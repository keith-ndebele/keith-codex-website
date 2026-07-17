/**
 * One-off: optimise the two FSSERVICES background photos into web variants.
 * Run from the Keith Codex project dir (where sharp is installed):
 *   node scripts/optimize-fsservices.mjs
 */
import sharp from 'sharp';

const DIR = 'C:\\Users\\Thabo\\OneDrive\\Desktop\\Claude and stuff\\FSSERVICES Redesign\\';
const FENCE = DIR + 'Electric-Fence-Installation-in-Randburg_068-474-7303.jpeg';
const CCTV = DIR + 'CCTV.jpg';
const kb = (n) => `${(n / 1024).toFixed(1)}KB`;

const jobs = [
  { src: FENCE, out: 'fence-hero.webp', width: 1920, fmt: 'webp', q: 72 },
  { src: FENCE, out: 'fence-hero.jpg', width: 1920, fmt: 'jpg', q: 74 },
  { src: FENCE, out: 'fence-hero-mobile.webp', width: 900, fmt: 'webp', q: 68 },
  { src: FENCE, out: 'fence-hero-mobile.jpg', width: 900, fmt: 'jpg', q: 70 },
  { src: CCTV, out: 'cctv-bg.webp', width: 1400, fmt: 'webp', q: 70 },
  { src: CCTV, out: 'cctv-bg.jpg', width: 1400, fmt: 'jpg', q: 72 },
  { src: CCTV, out: 'cctv-bg-mobile.webp', width: 800, fmt: 'webp', q: 66 },
];

for (const src of [FENCE, CCTV]) {
  const m = await sharp(src).metadata();
  console.log(`src ${src.split('\\').pop()}: ${m.width}x${m.height}`);
}
for (const j of jobs) {
  let p = sharp(j.src).resize({ width: j.width, withoutEnlargement: true });
  p = j.fmt === 'webp' ? p.webp({ quality: j.q }) : p.jpeg({ quality: j.q, mozjpeg: true });
  const info = await p.toFile(DIR + j.out);
  console.log(`${j.out}: ${info.width}w -> ${kb(info.size)}`);
}
console.log('Done.');
