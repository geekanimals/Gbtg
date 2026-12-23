import { site } from '@/data/site';

// Sends a form to the backend. Until NEXT_PUBLIC_API_URL is set there is no backend,
// so it returns { sent: false } and the form offers a ready email instead.
export async function sendRequest(subject, values) {
  const api = process.env.NEXT_PUBLIC_API_URL;
  if (!api) return { sent: false };

  const response = await fetch(`${api}/requests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ subject, values }),
  });
  if (!response.ok) throw new Error(`Request failed with ${response.status}`);
  return { sent: true };
}

// [{ label, value }] -> the text of the email
export function toMessage(answers) {
  return answers
    .filter((answer) => answer.value)
    .map((answer) => `${answer.label}: ${answer.value}`)
    .join('\n');
}

export function toEmailLink(subject, message) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
