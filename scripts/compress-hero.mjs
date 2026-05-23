import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const target = join(root, 'src', 'assets', 'images', 'hero-office.jpg');

const input = await readFile(target);
const output = await sharp(input)
  .rotate()
  .resize(1400, 900, { fit: 'inside', withoutEnlargement: true })
  .jpeg({ quality: 82, mozjpeg: true })
  .toBuffer();

await writeFile(target, output);
console.log(`Compressed hero-office.jpg: ${input.length} → ${output.length} bytes`);
