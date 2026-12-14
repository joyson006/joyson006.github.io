// Builds optimized portrait assets and the social share image into public/assets.
//
// With your photo: put pic.png (background-removed cutout) in the project root, then run `npm run images`.
// pic1.jpeg is the original photo, kept for reference.
// Without them, a "JP" monogram key-art placeholder is generated instead.
import sharp from 'sharp';
import { existsSync, mkdirSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

/** pic.png is the finished background-removed cutout (edges already cleaned and colour-corrected). */
async function photoCutout() {
  return sharp('pic.png').ensureAlpha().png().toBuffer();
}

/** Monogram key art: a glowing "J" built from strokes, with lakehouse layers and data nodes. */
function monogram() {
  const W = 1100, H = 1400;
  const nodes = Array.from({ length: 26 }, (_, i) => {
    const x = 120 + ((i * 337) % 860);
    const y = 180 + ((i * 211) % 980);
    const r = 3 + (i % 4) * 2;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#ff3d5a" fill-opacity="${0.25 + (i % 5) * 0.12}"/>`;
  }).join('');
  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="j" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset="0.55" stop-color="#ffd6dc"/><stop offset="1" stop-color="#ff3d5a"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="45%" r="50%">
        <stop offset="0" stop-color="#e5132b" stop-opacity="0.55"/><stop offset="1" stop-color="#e5132b" stop-opacity="0"/>
      </radialGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="22"/></filter>
    </defs>
    <ellipse cx="550" cy="640" rx="470" ry="560" fill="url(#glow)"/>
    ${nodes}
    <g fill="none" stroke="#ff3d5a" stroke-opacity="0.35" stroke-width="2">
      <path d="M140 1010 h820 l-70 90 h-680 z"/>
      <path d="M200 1130 h700 l-60 80 h-580 z" stroke-opacity="0.25"/>
      <path d="M250 1240 h600 l-50 70 h-500 z" stroke-opacity="0.15"/>
    </g>
    <path d="M700 170 V760 C700 930 600 1030 450 1030 C360 1030 290 995 240 930" fill="none" stroke="#ff3d5a" stroke-width="150" stroke-linecap="round" filter="url(#blur)" opacity="0.7"/>
    <path d="M700 170 V760 C700 930 600 1030 450 1030 C360 1030 290 995 240 930" fill="none" stroke="url(#j)" stroke-width="120" stroke-linecap="round"/>
    <path d="M520 170 H880" stroke="url(#j)" stroke-width="70" stroke-linecap="round"/>
  </svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}

const hasPhoto = existsSync('pic.png');
const cutout = hasPhoto ? await photoCutout() : await monogram();

for (const w of [1100, 720, 420]) {
  await sharp(cutout).resize({ width: w }).webp({ quality: 86, alphaQuality: 90 }).toFile(`${OUT}/portrait-${w}.webp`);
}

// Social share image (1200x630) on a dark backdrop
const portrait = await sharp(cutout).resize({ height: 600 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="g" cx="78%" cy="45%" r="45%"><stop offset="0" stop-color="#e5132b" stop-opacity="0.45"/><stop offset="1" stop-color="#e5132b" stop-opacity="0"/></radialGradient></defs>
        <rect width="1200" height="630" fill="url(#g)"/>
      </svg>`),
    },
    { input: portrait, gravity: 'southeast' },
    {
      input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <text x="72" y="300" font-family="Impact, 'DejaVu Sans Condensed', 'Arial Narrow', sans-serif" font-weight="700" font-size="104" fill="#f4f1ec" letter-spacing="4">JOYSON PETER</text>
        <text x="78" y="352" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="26" fill="#ff3d5a" letter-spacing="12">AI DATA ENGINEER</text>
        <text x="78" y="420" font-family="Helvetica, Arial, sans-serif" font-weight="600" font-size="18" fill="#a7a6ad" letter-spacing="5">AZURE DATABRICKS • MICROSOFT FABRIC • PYSPARK • GENERATIVE AI</text>
      </svg>`),
    },
  ])
  .jpeg({ quality: 85 })
  .toFile(`${OUT}/og-image.jpg`);
console.log(hasPhoto ? 'images built from photo' : 'images built from monogram placeholder');
