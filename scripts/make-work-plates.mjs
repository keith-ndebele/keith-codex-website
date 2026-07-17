// One-off: turn raw client-site screenshots into optimized work plates.
// Run from the Keith Codex Website repo root (sharp lives in its node_modules).
import sharp from 'sharp';
import { join } from 'node:path';

const SCRATCH = process.argv[2];
const OUT = join(process.cwd(), 'public', 'assets');

const jobs = [
  { src: 'cleanwave.png', name: 'work-cleanwave' },
  { src: 'trashysteez.png', name: 'work-trashysteez' },
];

for (const { src, name } of jobs) {
  const input = sharp(join(SCRATCH, src)).resize({ width: 960 });
  const webp = await input.clone().webp({ quality: 80 }).toFile(join(OUT, `${name}.webp`));
  const jpg = await input.clone().jpeg({ quality: 78, mozjpeg: true }).toFile(join(OUT, `${name}.jpg`));
  console.log(`${name}: webp ${Math.round(webp.size / 1024)}KB (${webp.width}x${webp.height}), jpg ${Math.round(jpg.size / 1024)}KB`);
}
