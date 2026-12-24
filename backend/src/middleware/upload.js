import multer from 'multer';

// Files are held in memory, checked and compressed, and only then stored.
export const oneFile = (name) =>
  multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024, files: 1, fields: 20, fieldSize: 20_000 },
  }).single(name);
