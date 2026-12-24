import { HttpError } from '../utils/httpError.js';

// Turns zod's list of problems into { fieldName: 'message' }, ready to show beside the inputs.
export function check(schema, data) {
  const result = schema.safeParse(data ?? {});
  if (result.success) return result.data;
  const fields = {};
  result.error.issues.forEach((issue) => {
    const name = issue.path.join('.') || issue.keys?.join(', ') || 'form';
    fields[name] ??= issue.message;
  });
  throw new HttpError(400, Object.values(fields)[0], fields);
}
