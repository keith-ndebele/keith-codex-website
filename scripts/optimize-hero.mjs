/**
 * Keith Codex - hero background optimisation.
 *
 * Takes the raw desk photo (Computer setup.jpg, ~1.7MB) and emits the
 * optimised hero variants used by the .hero background in css/styles.css:
 *   - bg-hero.webp / bg-hero.jpg          (desktop, 1920w)
 *   - bg-hero-mobile.webp / -mobile.jpg   (phones, 900w)
 *
 * Run with: node scripts/optimize-hero.mjs
 * Generated files land in public/assets/ and are committed.
 */
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const ASSETS = join(ROOT, 'public', 'assets');
const SRC = join(ROOT, 'Computer setup.jpg');

const kb = (n) => `${(n / 1024).toFixed(1)}KB`;

const variants = [
  { out: 'bg-hero.webp', width: 1920, fmt: 'webp', q: 70 },
  { out: 'bg-hero.jpg', width: 1920, fmt: 'jpg', q: 72 },
  { out: 'bg-hero-mobile.webp', width: 900, fmt: 'webp', q: 66 },
  { out: 'bg-hero-mobile.jpg', width: 900, fmt: 'jpg', q: 70 },
];

const meta = await sharp(SRC).metadata();
console.log(`source Computer setup.jpg: ${meta.width}x${meta.height}`);

for (const v of variants) {
  let pipe = sharp(SRC).resize({ width: v.width, withoutEnlargement: true });
  pipe = v.fmt === 'webp' ? pipe.webp({ quality: v.q }) : pipe.jpeg({ quality: v.q, mozjpeg: true });
  const info = await pipe.toFile(join(ASSETS, v.out));
  console.log(`${v.out}: ${v.width}w -> ${kb(info.size)}`);
}
console.log('Done.');
