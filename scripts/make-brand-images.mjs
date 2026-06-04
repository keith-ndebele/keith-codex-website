/**
 * Generate square brand profile-picture variants from the Keith Codex logo
 * (mark + "KEITH CODEX" wordmark, stacked, centered, circle-crop safe).
 * Output: brand/  (1024x1024 PNGs)
 * Run: node scripts/make-brand-images.mjs
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'brand');
await mkdir(OUT, { recursive: true });

const BG = '#0A0A0B';
const ACCENT = '#F26B1D';
const WHITE = '#FFFFFF';

const SIZE = 1024;

// Mark drawn in a 120x80 box, scaled to 300px wide, centered horizontally, upper area.
const markScale = 300 / 120; // 2.5
const markW = 120 * markScale; // 300
const tx = (SIZE - markW) / 2; // 362
const ty = 330;

const mark = (stroke) => `
  <g transform="translate(${tx},${ty}) scale(${markScale})" stroke="${stroke}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <polyline points="42,14 16,40 42,66"/>
    <line x1="52" y1="70" x2="68" y2="10"/>
    <polyline points="78,14 104,40 78,66"/>
  </g>`;

const wordmark = (fill) => `
  <text x="512" y="672" text-anchor="middle" font-family="Arial, 'Segoe UI', sans-serif" font-size="84" letter-spacing="4" fill="${fill}"><tspan font-weight="400">KEITH</tspan><tspan font-weight="800" dx="28">CODEX</tspan></text>`;

async function gen(name, bg, stroke, textFill) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">
    <rect width="${SIZE}" height="${SIZE}" fill="${bg}"/>
    ${mark(stroke)}
    ${wordmark(textFill)}
  </svg>`;
  const info = await sharp(Buffer.from(svg)).png().toFile(join(OUT, name));
  console.log(`${name}: ${SIZE}x${SIZE} ${(info.size / 1024).toFixed(1)}KB`);
}

await gen('profile-amber-on-dark.png', BG, ACCENT, WHITE);  // brand default
await gen('profile-dark-on-amber.png', ACCENT, BG, BG);     // bold inverted
await gen('profile-white-on-dark.png', BG, WHITE, WHITE);   // matches site logo
console.log('Done. Files in brand/');
