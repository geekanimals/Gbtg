import { site } from '@/data/site';
import { api, hasBackend } from './api';

// Sends a form of the website. type: one of the forms in the backend's validators/forms.js.
// Without a backend it returns { sent: false } and the form offers a ready email instead.
export async function sendRequest(type, values) {
  if (!hasBackend) return { sent: false };
  const { website, ...answers } = values;
  await api('/requests', { body: { type, values: answers, website } });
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
