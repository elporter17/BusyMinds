#!/usr/bin/env node
// Genera las imágenes de las palabras del ABC con OpenAI (el mismo motor que minidramas)
// en dos estilos: «drawing» (ilustración infantil) y «real» (foto realista).
// Quedan como WebP pequeños en src/assets/images/<estilo>/<idioma>/<palabra>.webp
// y se empaquetan con la app: funcionan sin internet.
//
// Uso:
//   node --env-file=../minidramas/.env scripts/generate-images.mjs                 (solo las que faltan)
//   ... --only es --style drawing --words avion,barco                              (un subconjunto)
//   ... --force                                                                    (regenera)
//   node scripts/generate-images.mjs --dry                                         (lista y estima el costo)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'src', 'assets', 'images');
const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };

const MODEL = opt('model', 'gpt-image-1-mini');
const QUALITY = opt('quality', 'medium');
const SIZE_PX = +opt('px', 384);
const ONLY = opt('only', null);
const STYLES = (opt('style', 'drawing,real')).split(',');
const WORDS = opt('words', null)?.split(',');
const CONCURRENCY = 4;
const COST_EACH = { 'gpt-image-1-mini': { low: 0.005, medium: 0.011, high: 0.036 } }[MODEL]?.[QUALITY] ?? 0.04;

// Igual que VoiceService.slug() en la app
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/ñ/g, 'n').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const PROMPT = {
  drawing: (c) => `A cute children's picture-book illustration of ${c}. One single subject, centered, fully visible, filling most of the frame. Friendly, rounded shapes, soft shading, bright cheerful colors, clean thick outlines. Plain pure white background. No text, no letters, no numbers, no watermark. Suitable for toddlers aged 2 to 6.`,
  real: (c) => `A high-quality, realistic photograph of ${c}. One single subject, centered, fully visible, filling most of the frame, sharp focus, soft natural light. Plain clean light-grey studio background. No text, no letters, no watermark, no people unless the subject requires it. Friendly and suitable for toddlers aged 2 to 6.`
};

function words() {
  const src = fs.readFileSync(path.join(root, 'src/app/services/image-style.service.ts'), 'utf8');
  const out = [];
  for (const lang of ['es', 'en']) {
    const start = src.indexOf(`letterDatabase${lang.toUpperCase()}`);
    const block = src.slice(start, src.indexOf('];', start));
    for (const m of block.matchAll(/word:\s*'([^']+)',\s*emoji:\s*'([^']+)'/g)) out.push({ lang, word: m[1], emoji: m[2] });
  }
  return out;
}

function concept({ lang, word, emoji }) {
  const l = lang === 'es' ? 'Spanish' : 'English';
  return `"${word}" (the ${l} word; the same thing the emoji ${emoji} shows)`;
}

async function generate(style, item, apiKey) {
  const res = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: MODEL, prompt: PROMPT[style](concept(item)), size: '1024x1024', quality: QUALITY, output_format: 'png', n: 1 })
  });
  const body = await res.json();
  if (!res.ok) throw new Error(`${res.status} ${body?.error?.message || JSON.stringify(body)}`);
  return Buffer.from(body.data[0].b64_json, 'base64');
}

async function main() {
  const list = words().filter(w => (!ONLY || w.lang === ONLY) && (!WORDS || WORDS.includes(slug(w.word))));
  const seen = new Set();
  const jobs = [];
  for (const style of STYLES) for (const w of list) {
    const file = path.join(outDir, style, w.lang, `${slug(w.word)}.webp`);
    if (seen.has(file)) continue; seen.add(file);
    if (flag('force') || !fs.existsSync(file)) jobs.push({ style, item: w, file });
  }
  console.log(`Imágenes por generar: ${jobs.length}. Modelo ${MODEL} (${QUALITY}), ${SIZE_PX}px WebP. Costo estimado ≈ $${(jobs.length * COST_EACH).toFixed(2)}`);
  if (flag('dry')) { for (const j of jobs) console.log(`  ${j.style}/${j.item.lang}/${slug(j.item.word)}  ${j.item.word} ${j.item.emoji}`); return; }
  const apiKey = process.env.OPENAI_API_KEY || process.env.OPEN_AI;
  if (!apiKey) throw new Error('Falta OPENAI_API_KEY (o OPEN_AI). Usa: node --env-file=<ruta a .env> scripts/generate-images.mjs');

  let i = 0, ok = 0, bad = 0;
  async function worker() {
    while (i < jobs.length) {
      const j = jobs[i++];
      fs.mkdirSync(path.dirname(j.file), { recursive: true });
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          const png = await generate(j.style, j.item, apiKey);
          await sharp(png).resize(SIZE_PX, SIZE_PX).webp({ quality: 78 }).toFile(j.file);
          ok++; break;
        } catch (e) {
          if (attempt === 3) { bad++; console.error(`✗ ${j.style}/${j.item.lang}/${j.item.word}: ${e.message}`); }
          else await new Promise(r => setTimeout(r, 2000 * attempt));
        }
      }
      if ((ok + bad) % 20 === 0) console.log(`  ${ok + bad}/${jobs.length}`);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  console.log(`Listo: ${ok} generadas, ${bad} con error.`);
  if (bad) process.exitCode = 1;
}

main().catch(e => { console.error(e.message); process.exit(1); });
