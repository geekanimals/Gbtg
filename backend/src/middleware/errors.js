import { env } from '../config/env.js';
import { HttpError } from '../utils/httpError.js';

export function unknownRoute(req) {
  throw new HttpError(404, `Nothing here: ${req.method} ${req.path}`);
}

// The last stop for every error. Only messages written for visitors leave the server.
export function handleErrors(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error instanceof HttpError) {
    return res.status(error.status).json({ error: error.message, fields: error.fields });
  }
  if (error.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: 'This file is too big. The limit is 10 MB.' });
  }
  if (error.name === 'MulterError') {
    return res.status(400).json({ error: 'Please send one file.' });
  }
  if (error.type === 'entity.too.large') {
    return res.status(413).json({ error: 'This is too long to send.' });
  }
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'The request could not be read.' });
  }
  if (error.code === 11000) {
    return res.status(409).json({ error: 'This already exists.' });
  }

  if (!env.isTest) console.error(`${req.method} ${req.path}`, error);
  return res.status(500).json({ error: 'Something went wrong on our side. Please try again.' });
}
