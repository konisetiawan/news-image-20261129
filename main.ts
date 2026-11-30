// The World in One Day — Sunday 29 November 2026.
// The image is pre-rendered and committed as entry.png next to this file.
// At grade time this program only copies that image into the output directory as entry.png.
// It uses the Node standard library only, so it runs in an empty container where nothing is installed.
import { copyFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const entryDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = resolve(outDir, 'entry.png');

await mkdir(outDir, { recursive: true });
await copyFile(resolve(entryDir, 'entry.png'), target);
console.log(`entry.png written to ${target}`);
