// Checks the Cloudflare lines in .env:  npm run files
// Also copies the website's own pictures into the bucket, if they are not there yet:
//   npm run files -- pictures
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { text } from 'node:stream/consumers';
import { fileURLToPath } from 'node:url';
import { env } from '../src/config/env.js';
import { openFile, removeStored, saveFile, savePicture } from '../src/services/storage.js';

const publicFolder = fileURLToPath(new URL('../../frontend/public', import.meta.url));
const reasons = {
  NoSuchBucket: 'There is no bucket with the name in R2_BUCKET_NAME.',
  AccessDenied: 'The key may not write to this bucket. It needs "Object Read & Write".',
  InvalidAccessKeyId: 'R2_ACCESS_KEY_ID is not right.',
  SignatureDoesNotMatch: 'R2_SECRET_ACCESS_KEY is not right.',
  Unauthorized: 'The two keys do not belong to this account.',
};

async function checkConnection() {
  const key = await saveFile('proof', 'webp', Buffer.from('test'));
  const file = await openFile(key);
  const isSame = file && (await text(file.stream)) === 'test';
  await removeStored(key);
  if (!isSame) throw new Error('a file was saved but could not be read back.');
  console.log(`Cloudflare works. Every new upload goes into the bucket "${env.R2_BUCKET_NAME}".`);
}

async function copyPictures() {
  const files = await readdir(path.join(publicFolder, 'images'), {
    recursive: true,
    withFileTypes: true,
  });
  const pictures = files.filter((file) => file.isFile() && !file.name.startsWith('.'));
  let copied = 0;
  for (const [index, file] of pictures.entries()) {
    const place = path.join(file.parentPath, file.name);
    const key = path.relative(publicFolder, place).split(path.sep).join('/');
    if (await savePicture(key, await readFile(place))) copied += 1;
    if ((index + 1) % 25 === 0) console.log(`  ${index + 1} of ${pictures.length} pictures`);
  }
  console.log(`Pictures of the website: ${pictures.length} in the bucket, ${copied} copied now.`);
}

if (!env.hasR2) {
  console.log('The Cloudflare lines in .env are empty, so files are kept in backend/uploads.');
} else {
  try {
    await checkConnection();
    if (process.argv[2] === 'pictures') await copyPictures();
  } catch (error) {
    console.log('Cloudflare did not work:', reasons[error.name] || error.message);
    process.exitCode = 1;
  }
}
process.exit();
