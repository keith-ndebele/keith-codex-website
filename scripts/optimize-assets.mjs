/**
 * Keith Codex - asset optimisation pipeline.
 *
 * - Compresses the 3 background JPGs and emits WebP versions.
 * - Generates the social share image (og-image.jpg, 1200x630).
 * - Generates the apple-touch-icon (180x180 PNG) from the brand mark.
 *
 * Run with: npm run build:assets
 * Generated files land in public/assets/ and are committed; node_modules is not.
 */
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ASSETS = join(__dirname, '..', 'public', 'assets');

// Brand tokens (mirror css/styles.css)
const BG = '#0A0A0B';
const ACCENT = '#F26B1D';
const WHITE = '#FFFFFF';
const TEXT = '#ECECEE';
const MUTED = '#A6A6AE';

const kb = (n) => `${(n / 1024).toFixed(1)}KB`;

// The code-bracket mark (from logo-mark.svg, drawn in a 120x80 box)
const MARK = (stroke, width) => `
  <g stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <polyline points="42,14 16,40 42,66"/>
    <line x1="52" y1="70" x2="68" y2="10"/>
    <polyline points="78,14 104,40 78,66"/>
  </g>`;

async function optimiseBackgrounds() {
  const backgrounds = [
    { file: 'bg-trust.jpg', width: 1920, jpgQ: 70, webpQ: 66 }, // hero (LCP-critical)
    { file: 'bg-workspace.jpg', width: 1600, jpgQ: 66, webpQ: 60 }, // Work band (below fold)
    { file: 'bg-code.jpg', width: 1600, jpgQ: 66, webpQ: 60 }, // About band (below fold)
  ];

  for (const b of backgrounds) {
    const src = join(ASSETS, b.file);
    const base = b.file.replace(/\.jpg$/, '');
    const input = await readFile(src); // buffer first so we can overwrite the source
    const meta = await sharp(input).metadata();

    const jpgOut = await sharp(input)
      .resize({ width: b.width, withoutEnlargement: true })
      .jpeg({ quality: b.jpgQ, mozjpeg: true })
      .toBuffer();
    await sharp(jpgOut).toFile(src); // overwrite original with compressed JPG fallback

    const webpInfo = await sharp(input)
      .resize({ width: b.width, withoutEnlargement: true })
      .webp({ quality: b.webpQ })
      .toFile(join(ASSETS, `${base}.webp`));

    console.log(
      `${b.file}: ${meta.width}x${meta.height} ${kb(input.length)} -> jpg ${kb(jpgOut.length)}, webp ${kb(webpInfo.size)}`
    );
  }
}

async function buildOgImage() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <radialGradient id="glow" cx="50%" cy="0%" r="85%">
        <stop offset="0%" stop-color="${ACCENT}" stop-opacity="0.18"/>
        <stop offset="55%" stop-color="${BG}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="630" fill="${BG}"/>
    <rect width="1200" height="630" fill="url(#glow)"/>
    <g transform="translate(112,118) scale(1.7)">${MARK(ACCENT, 8)}</g>
    <text x="114" y="382" font-family="Arial, 'Segoe UI', sans-serif" font-size="94" letter-spacing="4" fill="${WHITE}"><tspan font-weight="400">KEITH </tspan><tspan font-weight="800">CODEX</tspan></text>
    <text x="118" y="452" font-family="Arial, 'Segoe UI', sans-serif" font-size="40" letter-spacing="1" font-weight="600" fill="${TEXT}">Web Design &#183; Development &#183; Automation</text>
    <text x="118" y="508" font-family="Arial, 'Segoe UI', sans-serif" font-size="30" letter-spacing="1" fill="${MUTED}">Johannesburg, South Africa</text>
    <text x="118" y="576" font-family="'Courier New', monospace" font-size="26" letter-spacing="2" fill="${ACCENT}">keithcodex.co.za</text>
  </svg>`;
  const info = await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile(join(ASSETS, 'og-image.jpg'));
  console.log(`og-image.jpg: 1200x630 ${kb(info.size)}`);
}

async function buildAppleTouchIcon() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
    <rect width="180" height="180" fill="${BG}"/>
    <g transform="translate(33,52) scale(0.95)">${MARK(ACCENT, 8)}</g>
  </svg>`;
  const info = await sharp(Buffer.from(svg)).png().toFile(join(ASSETS, 'apple-touch-icon.png'));
  console.log(`apple-touch-icon.png: 180x180 ${kb(info.size)}`);
}

await optimiseBackgrounds();
await buildOgImage();
await buildAppleTouchIcon();
console.log('Done.');
