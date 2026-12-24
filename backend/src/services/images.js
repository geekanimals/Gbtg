import sharp from 'sharp';
import { HttpError } from '../utils/httpError.js';

// Makes a clean, small copy of a photo. Location and camera details inside the file are dropped,
// and a file that only pretends to be a picture is refused.
export async function toWebp(file, longestSide = 1800) {
  if (!file) throw new HttpError(400, 'Please add a photo.');
  try {
    return await sharp(file.buffer, { limitInputPixels: 60_000_000 })
      .rotate() // upright, as the phone showed it
      .resize(longestSide, longestSide, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
  } catch {
    throw new HttpError(400, 'We could not read this photo. Please use a JPG, PNG or WebP file.');
  }
}

export function checkPdf(file) {
  if (file?.buffer.subarray(0, 5).toString() !== '%PDF-') {
    throw new HttpError(400, 'Please choose a PDF file.');
  }
  return file.buffer;
}
