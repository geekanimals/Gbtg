import { randomUUID } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { mkdir, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { env } from '../config/env.js';

// Files live in Cloudflare R2, or in backend/uploads while the R2 keys are empty.
// Files go out through this server, so the bucket can stay private. Only with R2_PUBLIC_URL are the
// website's PDFs opened straight from the bucket.

const FOLDER = 'gbtg'; // inside the bucket, so that one bucket can serve several projects

const types = {
  webp: 'image/webp',
  jpg: 'image/jpeg',
  png: 'image/png',
  svg: 'image/svg+xml',
  pdf: 'application/pdf',
};
export const typeOf = (key) => types[key.split('.').pop()];
export const isKey = (key) =>
  /^(public|proof)\/[0-9a-f-]{36}\.(webp|pdf)$/.test(key) || isPictureKey(key);
// The website's own pictures keep their names, as in frontend/public/images.
export const isPictureKey = (key) =>
  /^images\/[a-z0-9-]+\/[a-z0-9-]+\.(webp|jpg|png|svg)$/.test(key);

const localDisk = {
  file: (key) => path.join(env.UPLOAD_DIR, key),
  async save(key, content) {
    await mkdir(path.dirname(this.file(key)), { recursive: true });
    await writeFile(this.file(key), content);
  },
  async open(key) {
    try {
      const { size } = await stat(this.file(key));
      return { stream: createReadStream(this.file(key)), size };
    } catch (error) {
      if (error.code === 'ENOENT') return null;
      throw error;
    }
  },
  async size(key) {
    return (await stat(this.file(key)).catch(() => null))?.size;
  },
  remove(key) {
    return rm(this.file(key), { force: true });
  },
};

function cloudflareR2() {
  const client = new S3Client({
    region: 'auto',
    endpoint: `https://${env.CF_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    forcePathStyle: true,
    credentials: { accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY },
    requestChecksumCalculation: 'WHEN_REQUIRED',
    responseChecksumValidation: 'WHEN_REQUIRED',
  });
  const place = (key) => ({ Bucket: env.R2_BUCKET_NAME, Key: `${FOLDER}/${key}` });
  return {
    save: (key, content) =>
      client.send(new PutObjectCommand({ ...place(key), Body: content, ContentType: typeOf(key) })),
    async open(key) {
      try {
        const object = await client.send(new GetObjectCommand(place(key)));
        return { stream: object.Body, size: object.ContentLength };
      } catch (error) {
        if (error.name === 'NoSuchKey') return null;
        throw error;
      }
    },
    // The size in bytes, or undefined when there is no such file.
    async size(key) {
      try {
        return (await client.send(new HeadObjectCommand(place(key)))).ContentLength;
      } catch (error) {
        if (error.$metadata?.httpStatusCode === 404) return undefined;
        throw error;
      }
    },
    remove: (key) => client.send(new DeleteObjectCommand(place(key))),
  };
}

const store = env.hasR2 ? cloudflareR2() : localDisk;

// folder: "public" for website pictures, "proof" for members' photos.
export async function saveFile(folder, extension, content) {
  const key = `${folder}/${randomUUID()}.${extension}`;
  await store.save(key, content);
  return key;
}

// Copies one of the website's own pictures. Answers false when the same one is there already.
export async function savePicture(key, content) {
  if (!isPictureKey(key)) throw new Error(`${key} is not a picture of the website`);
  if ((await store.size(key)) === content.length) return false;
  await store.save(key, content);
  return true;
}

export const openFile = (key) => (isKey(key) ? store.open(key) : null);

// Website pictures and files of members, by their address: /api/files/....
export async function savePublicFile(extension, content) {
  const key = await saveFile('public', extension, content);
  return `/api/files/${key.split('/')[1]}`;
}

// Where a website PDF can be opened without this server, or null. Pictures always go through it,
// because Next makes them smaller on the way.
export const directAddress = (key) =>
  env.hasR2 && env.R2_PUBLIC_URL && isKey(key) && /^public\/.+\.pdf$/.test(key)
    ? `${env.R2_PUBLIC_URL.replace(/\/$/, '')}/${FOLDER}/${key}`
    : null;

export const removePublicFile = (url) =>
  url?.startsWith('/api/files/') ? removeFile(`public/${url.split('/').pop()}`) : undefined;

// Lets an error through; removeFile() below only notes it.
export const removeStored = (key) => store.remove(key);

export async function removeFile(key) {
  if (!key) return;
  try {
    await removeStored(key);
  } catch (error) {
    console.error(`File ${key} was not removed:`, error.message);
  }
}

export async function sendFile(res, key, { cache, download = false }) {
  const file = await openFile(key);
  if (!file) return false;
  res.set({
    'Content-Type': typeOf(key),
    'Content-Length': String(file.size),
    'Cache-Control': cache,
    'Content-Disposition': download ? 'attachment' : 'inline',
  });
  file.stream.on('error', () => res.destroy());
  file.stream.pipe(res);
  return true;
}
