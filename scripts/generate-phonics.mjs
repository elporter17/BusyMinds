#!/usr/bin/env node
// Genera el sonido puro de cada letra (botón «Sonido» del ABC): /m/, /s/, /b/, /ă/…
// sin sílabas, sin vocal pegada y sin el nombre de la letra.
//
// Una voz sintética no pronuncia bien un fonema suelto, así que se le pide una
// palabra de ejemplo y se recorta el sonido con ffmpeg:
//   stretch: alarga el primer sonido («mmmmoon») y se toma ese tramo (vocales y continuas)
//   stop:    palabra normal y se toma el primer instante (b, p, t, k, d, g…)
//   end:     el sonido está al final de la palabra («box» → /ks/)
// El clip final repite el sonido dos veces con una pausa corta.
//
// Uso:
//   node --env-file=../minidramas/.env scripts/generate-phonics.mjs              (todas las que faltan)
//   node --env-file=../minidramas/.env scripts/generate-phonics.mjs --keys en/m,es/r --force
//   node scripts/generate-phonics.mjs --dry

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'src', 'assets', 'voice');
const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const MODEL = opt('model', 'gpt-4o-mini-tts');
const VOICE = opt('voice', 'coral');
const FFMPEG = opt('ffmpeg', path.join(root, '..', 'minidramas', 'node_modules', 'ffmpeg-static', 'ffmpeg.exe'));
const KEYS = opt('keys', null)?.split(',');
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'phonics-'));

// [letra]: [modo, palabra de ejemplo, segundos a conservar, pista del sonido]
const LETTERS = {
  en: {
    A: ['stretch', 'apple', 0.45, 'the short a sound /æ/ as in apple'],
    B: ['stop', 'ball', 0.09, '/b/'],
    C: ['stop', 'cat', 0.13, 'the hard c sound /k/'],
    D: ['stop', 'dog', 0.09, '/d/'],
    E: ['stretch', 'egg', 0.45, 'the short e sound /ɛ/ as in egg'],
    F: ['fric', 'fish', 0.45, '/f/'],
    G: ['stop', 'goat', 0.09, 'the hard g sound /g/'],
    H: ['stretch', 'hat', 0.25, 'a soft breathy /h/'],
    I: ['stretch', 'it', 0.45, 'the short i sound /ɪ/ as in it'],
    J: ['stop', 'jam', 0.16, '/dʒ/'],
    K: ['stop', 'kite', 0.13, '/k/'],
    L: ['stretch', 'lion', 0.45, '/l/'],
    M: ['stretch', 'moon', 0.45, '/m/'],
    N: ['stretch', 'nest', 0.45, '/n/'],
    O: ['stretch', 'otter', 0.45, 'the short o sound /ɑ/ as in otter'],
    P: ['stop', 'pig', 0.13, '/p/'],
    Q: ['stretch', 'queen', 0.2, 'the /kw/ sound, a k sliding into w'],
    R: ['stretch', 'rabbit', 0.4, 'the American /r/'],
    S: ['fric', 'sun', 0.45, '/s/'],
    T: ['stop', 'top', 0.13, '/t/'],
    U: ['stretch', 'up', 0.45, 'the short u sound /ʌ/ as in up'],
    V: ['stretch', 'van', 0.45, '/v/'],
    W: ['stretch', 'worm', 0.25, '/w/'],
    X: ['end', 'box', 0.28, '/ks/'],
    Y: ['stretch', 'yo-yo', 0.25, '/j/ as in yes'],
    Z: ['fric', 'zebra', 0.45, '/z/']
  },
  es: {
    A: ['vowel', 'Aaaa.', 0.6, 'la vocal a'],
    B: ['stop', 'barco', 0.09, 'la b'],
    C: ['stop', 'casa', 0.13, 'la c fuerte, como k'],
    D: ['stop', 'dedo', 0.09, 'la d'],
    E: ['vowel', 'Eeee.', 0.6, 'la vocal e'],
    F: ['fric', 'flor', 0.45, 'la f'],
    G: ['stop', 'gato', 0.09, 'la g suave de gato'],
    H: ['silent', null, 0, null],
    I: ['vowel', 'Iiii.', 0.6, 'la vocal i'],
    J: ['fric', 'jirafa', 0.4, 'la j española, áspera'],
    K: ['stop', 'koala', 0.13, 'la k'],
    L: ['stretch', 'luna', 0.45, 'la l'],
    M: ['stretch', 'mamá', 0.45, 'la m'],
    N: ['stretch', 'nube', 0.45, 'la n'],
    'Ñ': ['stretch', 'ñandú', 0.4, 'la ñ'],
    O: ['vowel', 'Oooo.', 0.6, 'la vocal o'],
    P: ['stop', 'pato', 0.13, 'la p'],
    Q: ['stop', 'queso', 0.13, 'la q, que suena como k'],
    R: ['stretch', 'rosa', 0.45, 'la r fuerte, vibrante'],
    S: ['fric', 'sol', 0.45, 'la s'],
    T: ['stop', 'tomate', 0.13, 'la t'],
    U: ['vowel', 'Uuuu.', 0.6, 'la vocal u'],
    V: ['stop', 'vaca', 0.09, 'la v, que en español suena como b'],
    W: ['stretch', 'wafle', 0.25, 'la w, que suena como u'],
    X: ['end', 'taxi', 0.3, 'la x, que suena ks'],
    Y: ['stretch', 'yoyo', 0.35, 'la y de yoyo'],
    Z: ['fric', 'zapato', 0.45, 'la z, que en Latinoamérica suena como s']
  }
};

// Igual que VoiceService.slug()
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ñ/g, 'n').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const keyOf = (L) => (L === 'Ñ' ? 'enie' : slug(L));

function instructions(lang, mode, word, hint) {
  if (lang === 'es') {
    const base = 'Idioma: español latinoamericano. Eres una maestra de preescolar enseñando los sonidos de las letras. Voz clara y cálida.';
    if (mode === 'stretch' || mode === 'fric') return `${base} Di solo la palabra "${word}", pero alarga mucho el primer sonido (${hint}) durante un segundo entero antes de terminar la palabra, por ejemplo «mmmmmmamá». No digas nada más.`;
    return `${base} Di solo la palabra "${word}", una vez, clara y despacio. No digas nada más.`;
  }
  const base = 'Language: American English. You are a preschool teacher teaching letter sounds (phonics). Clear and warm.';
  if (mode === 'stretch' || mode === 'fric') return `${base} Say only the word "${word}", but hold its very first sound (${hint}) for a full second before finishing the word, like "mmmmmmoon". Say nothing else.`;
  return `${base} Say only the word "${word}", once, clearly and slowly. Say nothing else.`;
}

async function tts(text, instr, apiKey) {
  const res = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: MODEL, voice: VOICE, input: text, instructions: instr, response_format: 'wav' })
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return Buffer.from(await res.arrayBuffer());
}

// Pico de un archivo en dB (ffmpeg volumedetect)
function peakDb(file) {
  const r = spawnSync(FFMPEG, ['-i', file, '-af', 'volumedetect', '-f', 'null', '-']);
  const m = /max_volume: (-?[0-9.]+) dB/.exec(String(r.stderr));
  return m ? +m[1] : -99;
}

function ff(argv) {
  const r = spawnSync(FFMPEG, ['-v', 'error', '-y', ...argv]);
  if (r.status !== 0) throw new Error(`ffmpeg: ${r.stderr}`);
}

// Lee un WAV PCM16 mono y devuelve { rate, samples }
function readWav(file) {
  const b = fs.readFileSync(file);
  const rate = b.readUInt32LE(24);
  let i = 12, data = null;
  while (i < b.length - 8) { const id = b.toString('ascii', i, i + 4), len = b.readUInt32LE(i + 4); if (id === 'data') { data = b.subarray(i + 8, i + 8 + Math.min(len, b.length - i - 8)); break; } i += 8 + len; }
  const samples = new Int16Array(data.buffer, data.byteOffset, Math.floor(data.length / 2));
  return { rate, samples };
}

// Busca el primer sonido por energía (ventanas de 10 ms):
//   stretch/vowel: desde el inicio hasta que la energía cae (cierre de la consonante siguiente), máx. «secs»
//   fric: el siseo, hasta que bajan los cruces por cero (empieza la vocal)
//   stop: desde el inicio hasta que arranca la vocal (+30 ms)
//   end: el último tramo con sonido, «secs» segundos
function segment(srcWav, mode, secs) {
  const { rate, samples } = readWav(srcWav);
  const win = Math.round(rate * 0.01), rms = [], zcr = [];
  for (let i = 0; i + win <= samples.length; i += win) { let s = 0, z = 0; for (let j = i; j < i + win; j++) { s += samples[j] * samples[j]; if (j > i && (samples[j] >= 0) !== (samples[j - 1] >= 0)) z++; } rms.push(Math.sqrt(s / win)); zcr.push(z / win); }
  const peak = Math.max(...rms), on = peak * 0.08, dip = peak * 0.12, max = Math.round(secs * 100);
  if (mode === 'end') {
    let e = rms.length - 1; while (e > 0 && rms[e] < on) e--;
    return [Math.max(0, e - max + 1) / 100, (e + 1) / 100];
  }
  let s0 = 0; while (s0 < rms.length && rms[s0] < on) s0++;
  if (mode === 'stop') {
    // golpe de la consonante: se salta el murmullo previo (sonoras b, d, g) y corta cuando arranca la vocal
    let b0 = s0; while (b0 < rms.length && rms[b0] < peak * 0.25) b0++;
    b0 = Math.max(s0, b0 - 2);
    let v = b0 + 1; while (v < rms.length && rms[v] < peak * 0.6) v++;
    const e = Math.min(Math.max(v + 3, b0 + 5), b0 + 15);
    return [b0 / 100, e / 100];
  }
  if (mode === 'fric') {
    // siseo: muchos cruces por cero; la vocal que sigue tiene pocos
    let e = s0 + 5;
    while (e < rms.length && e - s0 < max && !(zcr[e] < 0.1 && zcr[e + 1] < 0.1)) e++;
    return [s0 / 100, e / 100];
  }
  let e = s0 + 8; // al menos 80 ms
  while (e < rms.length && e - s0 < max && !(rms[e] < dip && rms[e + 1] < dip && rms[e + 2] < dip)) e++;
  return [s0 / 100, e / 100];
}

// Recorta el sonido y arma «sonido · pausa · sonido» en MP3 de 48 kbps
function cut(srcWav, mode, secs, outMp3) {
  const one = path.join(tmpDir, 'one.wav');
  const [a, b] = segment(srcWav, mode, secs);
  const d = b - a, fade = Math.min(0.05, d / 3);
  // Volumen parejo: el pico del tramo queda en -6 dB (máx. +36 dB de ganancia)
  const { rate, samples } = readWav(srcWav);
  let pk = 1; for (let i = Math.floor(a * rate); i < Math.min(samples.length, Math.floor(b * rate)); i++) pk = Math.max(pk, Math.abs(samples[i]));
  const pkDb = 20 * Math.log10(pk / 32768);
  if (pkDb < -40 || d < (mode === 'stop' ? 0.04 : 0.1)) throw new Error(`recorte vacío (${d.toFixed(2)} s, ${pkDb.toFixed(0)} dB)`);
  const gain = Math.min(36, -6 - pkDb);
  ff(['-i', srcWav, '-af', `atrim=${a.toFixed(3)}:${b.toFixed(3)},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st=${(d - fade).toFixed(3)}:d=${fade.toFixed(3)},volume=${gain.toFixed(1)}dB`, one]);
  const gap = mode === 'stop' ? 0.45 : 0.35;
  ff(['-i', one, '-i', one, '-filter_complex',
    `[0]apad=pad_dur=${gap}[a];[a][1]concat=n=2:v=0:a=1,adelay=150|150,apad=pad_dur=0.15`, '-ac', '1', '-b:a', '48k', outMp3]);
}

async function main() {
  const jobs = [];
  for (const lang of ['es', 'en']) for (const [L, spec] of Object.entries(LETTERS[lang])) {
    const id = `${lang}/${keyOf(L)}`;
    const file = path.join(outDir, lang, `phonics-${keyOf(L)}.mp3`);
    if (KEYS && !KEYS.includes(id)) continue;
    if (!flag('force') && fs.existsSync(file) && !KEYS) continue;
    jobs.push({ lang, L, spec, id, file });
  }
  console.log(`Sonidos por generar: ${jobs.length}`);
  if (flag('dry')) { jobs.forEach(j => console.log(`  ${j.id}  ${j.spec[0]} «${j.spec[1]}»`)); return; }
  if (!fs.existsSync(FFMPEG)) throw new Error(`No encontré ffmpeg en ${FFMPEG} (usa --ffmpeg <ruta>)`);
  const apiKey = process.env.OPENAI_API_KEY || process.env.OPEN_AI;
  if (!apiKey) throw new Error('Falta OPENAI_API_KEY (o OPEN_AI)');

  for (const j of jobs) {
    const [mode, word, secs, hint] = j.spec;
    try {
      if (mode === 'silent') {
        // La H en español no suena: se dice una frase corta en lugar del sonido
        const wav = await tts('¡La hache no suena!', 'Idioma: español latinoamericano. Maestra de preescolar, voz cálida y divertida, en tono de secreto. Di solo el texto.', apiKey);
        const src = path.join(tmpDir, 'h.wav'); fs.writeFileSync(src, wav);
        ff(['-i', src, '-ac', '1', '-b:a', '48k', j.file]);
      } else for (let attempt = 1; ; attempt++) {
        try {
        const instr = mode === 'vowel' ? 'Idioma: español latinoamericano. Maestra de preescolar enseñando las vocales. Di solo el sonido de la vocal, puro y alargado, sin nada más.' : instructions(j.lang, mode, word, hint);
        const wav = await tts(word, instr, apiKey);
        const src = path.join(tmpDir, `${j.lang}-${keyOf(j.L)}.wav`); fs.writeFileSync(src, wav);
        cut(src, mode, secs, j.file);
        const p = peakDb(j.file);
        if (p < -12) throw new Error(`clip muy bajo (${p} dB)`);
        break;
        } catch (e) { if (attempt >= 4) throw e; console.log(`  ↻ ${j.id}: ${e.message}, reintento ${attempt}`); }
      }
      console.log(`✓ ${j.id}`);
    } catch (e) { console.error(`✗ ${j.id}: ${e.message}`); process.exitCode = 1; }
  }
}

main().catch(e => { console.error(e.message); process.exit(1); });
