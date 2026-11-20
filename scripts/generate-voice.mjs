#!/usr/bin/env node
// Genera los audios de voz de la app (letras, palabras y números en español e inglés)
// con OpenAI gpt-4o-mini-tts, el mismo motor que usa minidramas.
// Los archivos quedan en src/assets/voice/<idioma>/ y se empaquetan con la app,
// así la voz funciona sin internet y suena igual en todos los teléfonos.
//
// Uso:
//   node --env-file=../minidramas/.env scripts/generate-voice.mjs            (solo los que faltan)
//   node --env-file=../minidramas/.env scripts/generate-voice.mjs --force    (regenera todos)
//   node scripts/generate-voice.mjs --dry                                    (lista y estima el costo)
//   ... --voice coral --only es                                              (otra voz o un solo idioma)
//
// La clave se lee de OPENAI_API_KEY o OPEN_AI.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'src', 'assets', 'voice');
const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name, def) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : def; };

const MODEL = opt('model', 'gpt-4o-mini-tts');
const VOICE = opt('voice', 'coral');
const ONLY = opt('only', null);
const CONCURRENCY = 4;
// ffmpeg para dejar los MP3 a 48 kbps mono (la API los entrega a 128 kbps)
const FFMPEG = opt('ffmpeg', path.join(root, '..', 'minidramas', 'node_modules', 'ffmpeg-static', 'ffmpeg.exe'));

// Debe coincidir con voiceKey() en src/app/services/voice.service.ts
export const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/ñ/g, 'n').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const LETTER_NAMES = {
  es: { A: 'a', B: 'be', C: 'ce', D: 'de', E: 'e', F: 'efe', G: 'ge', H: 'hache', I: 'i', J: 'jota', K: 'ka', L: 'ele', M: 'eme', N: 'ene', 'Ñ': 'eñe', O: 'o', P: 'pe', Q: 'cu', R: 'erre', S: 'ese', T: 'te', U: 'u', V: 've', W: 'doble ve', X: 'equis', Y: 'i griega', Z: 'zeta' },
  en: { A: 'A', B: 'B', C: 'C', D: 'D', E: 'E', F: 'F', G: 'G', H: 'H', I: 'I', J: 'J', K: 'K', L: 'L', M: 'M', N: 'N', O: 'O', P: 'P', Q: 'Q', R: 'R', S: 'S', T: 'T', U: 'U', V: 'V', W: 'W', X: 'X', Y: 'Y', Z: 'Z' }
};

const STYLE = {
  es: 'Idioma: español latinoamericano neutro. Eres una maestra de preescolar cariñosa hablando con niños de 2 a 6 años. Voz cálida, alegre y muy clara, ritmo pausado. Pronuncia exactamente el texto, una sola vez, sin añadir nada.',
  en: 'Language: American English. You are a warm, cheerful preschool teacher talking to children aged 2 to 6. Very clear, friendly and slightly slow. Say exactly the text, once, adding nothing.'
};
const KIND_HINT = {
  letter: { es: 'Es el nombre de una letra del abecedario: dilo como se nombra la letra.', en: 'This is a single letter of the alphabet: say its letter name.' },
  word: { es: 'Es una sola palabra: dila con entusiasmo suave.', en: 'This is a single word: say it with gentle enthusiasm.' },
  number: { es: 'Es un número: dilo con claridad.', en: 'This is a number: say it clearly.' }
};

function readSource(rel) { return fs.readFileSync(path.join(root, rel), 'utf8'); }

// Letras y palabras de image-style.service.ts (bases letterDatabaseES y letterDatabaseEN)
function lettersAndWords() {
  const src = readSource('src/app/services/image-style.service.ts');
  const out = { es: { letters: new Set(), words: new Set() }, en: { letters: new Set(), words: new Set() } };
  for (const lang of ['es', 'en']) {
    const start = src.indexOf(`letterDatabase${lang.toUpperCase()}`);
    if (start < 0) throw new Error(`No encontré letterDatabase${lang.toUpperCase()}`);
    const end = src.indexOf('];', start);
    const block = src.slice(start, end);
    for (const m of block.matchAll(/letter:\s*'([^']+)'/g)) out[lang].letters.add(m[1].toUpperCase());
    for (const m of block.matchAll(/word:\s*'([^']+)'/g)) out[lang].words.add(m[1]);
  }
  return out;
}

function numbers() {
  const src = readSource('src/app/services/numbers-data.service.ts');
  const map = new Map();
  for (const m of src.matchAll(/number:\s*(\d+)[^}]*wordES:\s*'([^']+)'[^}]*wordEN:\s*'([^']+)'/g)) map.set(+m[1], { es: m[2], en: m[3] });
  return map;
}

function buildJobs() {
  const lw = lettersAndWords();
  const nums = numbers();
  const jobs = [];
  for (const lang of ['es', 'en']) {
    if (ONLY && ONLY !== lang) continue;
    for (const L of lw[lang].letters) {
      const text = LETTER_NAMES[lang][L];
      if (!text) throw new Error(`Falta el nombre de la letra ${L} (${lang})`);
      jobs.push({ lang, kind: 'letter', key: `letter-${slug(L === 'Ñ' ? 'enie' : L)}`, text });
    }
    for (const w of lw[lang].words) jobs.push({ lang, kind: 'word', key: `word-${slug(w)}`, text: w });
    for (const [n, words] of nums) jobs.push({ lang, kind: 'number', key: `number-${n}`, text: words[lang] });
  }
  const seen = new Set();
  return jobs.filter(j => { const id = `${j.lang}/${j.key}`; if (seen.has(id)) return false; seen.add(id); return true; });
}

async function speak(job, apiKey) {
  const res = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL, voice: VOICE, input: job.text, response_format: 'mp3',
      instructions: `${STYLE[job.lang]} ${job.hint || KIND_HINT[job.kind][job.lang]}`
    })
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return Buffer.from(await res.arrayBuffer());
}

function compress(file) {
  if (!fs.existsSync(FFMPEG)) return;
  const tmp = `${file}.tmp.mp3`;
  const r = spawnSync(FFMPEG, ['-v', 'error', '-y', '-i', file, '-ac', '1', '-b:a', '48k', tmp]);
  if (r.status === 0) fs.renameSync(tmp, file);
}

async function main() {
  const jobs = buildJobs();
  const KEYS = opt('keys', null)?.split(',');
  const pending = jobs.filter(j => (!KEYS || KEYS.includes(`${j.lang}/${j.key}`)) && (flag('force') || !fs.existsSync(path.join(outDir, j.lang, `${j.key}.mp3`))));
  // ≈1.2 s por clip; gpt-4o-mini-tts ≈ $0.015 por minuto
  const estimate = (pending.length * 1.2 / 60 * 0.015).toFixed(3);
  console.log(`Clips: ${jobs.length} en total, ${pending.length} por generar. Voz ${VOICE}, modelo ${MODEL}. Costo estimado ≈ $${estimate}`);
  if (flag('dry')) { for (const j of pending) console.log(`  ${j.lang}/${j.key}  "${j.text}"`); return; }
  const apiKey = process.env.OPENAI_API_KEY || process.env.OPEN_AI;
  if (!apiKey) throw new Error('Falta OPENAI_API_KEY (o OPEN_AI). Usa: node --env-file=<ruta a .env> scripts/generate-voice.mjs');

  let done = 0, failed = 0, i = 0;
  async function worker() {
    while (i < pending.length) {
      const job = pending[i++];
      const file = path.join(outDir, job.lang, `${job.key}.mp3`);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      for (let attempt = 1; attempt <= 3; attempt++) {
        try { fs.writeFileSync(file, await speak(job, apiKey)); compress(file); done++; break; }
        catch (e) {
          if (attempt === 3) { failed++; console.error(`✗ ${job.lang}/${job.key}: ${e.message}`); }
          else await new Promise(r => setTimeout(r, 1500 * attempt));
        }
      }
      if ((done + failed) % 25 === 0) console.log(`  ${done + failed}/${pending.length}`);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  const manifest = {};
  for (const j of jobs) (manifest[j.lang] ||= []).push(j.key);
  fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify({ model: MODEL, voice: VOICE, clips: manifest }, null, 1) + '\n');
  console.log(`Listo: ${done} generados, ${failed} con error. Audios en src/assets/voice/`);
  if (failed) process.exitCode = 1;
}

main().catch(e => { console.error(e.message); process.exit(1); });
