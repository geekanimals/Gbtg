import { randomUUID } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { mkdir, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { env } from '../config/env.js';

// Files live in Cloudflare R2, or in backend/uploads while the R2 keys are empty.
// The bucket stays private: every file goes out through this server.

const types = { webp: 'image/webp', pdf: 'application/pdf' };
export const typeOf = (key) => types[key.split('.').pop()];
export const isKey = (key) => /^(public|proof)\/[0-9a-f-]{36}\.(webp|pdf)$/.test(key);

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
  remove(key) {
    return rm(this.file(key), { force: true });
  },
};

function cloudflareR2() {
  const client = new S3Client({
    region: 'auto',
    endpoint: env.R2_ENDPOINT || `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    forcePathStyle: true,
    credentials: { accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY },
    requestChecksumCalculation: 'WHEN_REQUIRED',
    responseChecksumValidation: 'WHEN_REQUIRED',
  });
  const place = (key) => ({ Bucket: env.R2_BUCKET, Key: `${env.R2_FOLDER}/${key}` });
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

export const openFile = (key) => (isKey(key) ? store.open(key) : null);

// Website pictures and files of members, by their address: /api/files/....
export async function savePublicFile(extension, content) {
  const key = await saveFile('public', extension, content);
  return `/api/files/${key.split('/')[1]}`;
}

export const removePublicFile = (url) =>
  url?.startsWith('/api/files/') ? removeFile(`public/${url.split('/').pop()}`) : undefined;

export async function removeFile(key) {
  if (!key) return;
  try {
    await store.remove(key);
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
