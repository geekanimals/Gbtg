// An error with a message that is safe to show to the visitor.
export class HttpError extends Error {
  constructor(status, message, fields) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

export const notFound = (what = 'This page') => new HttpError(404, `${what} was not found.`);
