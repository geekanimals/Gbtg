// Talks to the backend from the browser. Next passes /api on to it (see next.config.mjs).

export const hasBackend = process.env.NEXT_PUBLIC_HAS_BACKEND === 'yes';

// message: ready to show. fields: { email: 'Please check the email address' }
export class ApiError extends Error {
  constructor(message, status = 0, fields = {}) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

// api('/auth/login', { body: { email, password } }) sends POST; without a body it reads.
export async function api(path, { method, body } = {}) {
  const isForm = body instanceof FormData;
  let response;
  try {
    response = await fetch(`/api${path}`, {
      method: method || (body === undefined ? 'GET' : 'POST'),
      headers: body === undefined || isForm ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined || isForm ? body : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(
      'We could not reach the server. Please check your connection and try again.',
    );
  }
  const answer = await response.json().catch(() => null);
  if (!response.ok || !answer) {
    throw new ApiError(
      answer?.error || 'Something went wrong. Please try again in a few minutes.',
      response.status,
      answer?.fields,
    );
  }
  return answer;
}
