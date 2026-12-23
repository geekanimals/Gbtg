// Downloads the photos and logos of the old website into public/images.
// Runs by itself before `npm run dev` and `npm run build`; files that are already
// there are skipped, so after the first run it takes no time.
// To replace a photo, put your own file at the same path in public/images.

import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const sources = JSON.parse(await readFile(path.join(root, 'data/image-sources.json'), 'utf8'));

const missing = Object.entries(sources).filter(
  ([file]) => !existsSync(path.join(root, 'public', file)),
);
if (missing.length === 0) process.exit(0);

console.log(`Getting ${missing.length} images from the old website. This happens only once.`);

async function download([file, { wixId, size }]) {
  const type = file.endsWith('.png') ? 'png' : 'jpg';
  const url = `https://static.wixstatic.com/media/${wixId}/v1/fit/w_${size},h_${size},q_85/image.${type}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${response.status} for ${file}`);
  const target = path.join(root, 'public', file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, Buffer.from(await response.arrayBuffer()));
}

const queue = [...missing];
const failed = [];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) {
      const item = queue.shift();
      try {
        await download(item);
      } catch (error) {
        failed.push(`${item[0]} (${error.message})`);
      }
    }
  }),
);

console.log(`Images ready: ${missing.length - failed.length} of ${missing.length}.`);
if (failed.length) {
  console.log('Not downloaded, run "npm run images" to try again:');
  failed.slice(0, 10).forEach((line) => console.log(`  ${line}`));
}
