// Genera los gráficos de la ficha de Google Play en store/: ícono 512 y gráfico de funciones 1024x500.
import sharp from 'sharp';
import fs from 'node:fs';
const logo = (px) => sharp('resources/busy-minds-logo.png').resize(px, px).toBuffer();

// Ícono de Play Store: 512x512, sin transparencia
await sharp({ create: { width: 512, height: 512, channels: 4, background: '#FFF7E6' } })
  .composite([{ input: await logo(400), gravity: 'center' }]).flatten({ background: '#FFF7E6' }).png().toFile('store/icon-512.png');

// Gráfico de funciones
const W = 1024, H = 500;
const bg = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF4D6"/><stop offset="1" stop-color="#D9F1FF"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <circle cx="900" cy="70" r="120" fill="#FFD66B" opacity=".35"/><circle cx="120" cy="470" r="140" fill="#8FD3F4" opacity=".3"/>
  <text x="300" y="205" font-family="Segoe UI, Arial Rounded MT Bold, Arial" font-weight="800" font-size="66" fill="#2E3A4A">Busy Minds</text>
  <text x="304" y="262" font-family="Segoe UI, Arial" font-weight="600" font-size="34" fill="#F2705E">Smart Kids</text>
  <text x="304" y="322" font-family="Segoe UI, Arial" font-weight="600" font-size="28" fill="#3F5468">ABC · 123 · English &amp; Español</text>
  <rect x="304" y="350" rx="22" width="300" height="44" fill="#4CAF7A"/>
  <text x="454" y="380" text-anchor="middle" font-family="Segoe UI, Arial" font-weight="700" font-size="22" fill="#fff">Sin anuncios · No ads</text>
</svg>`);
const card = async (file, px) => {
  const img = await sharp(file).resize(px, px).toBuffer();
  const mask = Buffer.from(`<svg width="${px}" height="${px}"><rect width="${px}" height="${px}" rx="${px * 0.18}" fill="#fff"/></svg>`);
  return sharp(img).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
};
const pics = ['avion', 'gato', 'abeja', 'helado'].map(w => `src/assets/images/drawing/es/${w}.webp`).filter(f => fs.existsSync(f));
const layers = [{ input: await logo(250), left: 30, top: 125 }];
const spots = [[740, 40], [880, 150], [745, 265], [880, 360]];
for (let i = 0; i < pics.length; i++) layers.push({ input: await card(pics[i], 124), left: spots[i][0], top: spots[i][1] });
await sharp(bg).composite(layers).png().toFile('store/feature-graphic-1024x500.png');
console.log('store/icon-512.png y store/feature-graphic-1024x500.png listos');
