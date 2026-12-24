import nodemailer from 'nodemailer';
import { env, siteUrl } from '../config/env.js';

const transport = env.hasMail
  ? nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_PORT === 465,
      requireTLS: env.isProduction && env.SMTP_PORT !== 465,
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
    })
  : null;

const escapeHtml = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (sign) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[sign],
  );

const paragraph = (text) =>
  `<p style="margin:0 0 14px">${escapeHtml(text).replaceAll('\n', '<br>')}</p>`;
const link = (url, label, style) =>
  `<a href="${escapeHtml(url)}" style="${style}">${escapeHtml(label)}</a>`;

function sectionHtml({ title, items }) {
  const rows = items.map(
    ({ title: name, text, href }) =>
      `<p style="margin:0 0 4px;font-weight:600">${escapeHtml(name)}</p>${text ? paragraph(text) : ''}` +
      (href ? `<p style="margin:0 0 18px">${link(href, 'Read more', 'color:#14803f')}</p>` : ''),
  );
  return `<h2 style="margin:28px 0 14px;padding-top:22px;border-top:1px solid #dde6e0;font-size:18px;color:#14803f">${escapeHtml(title)}</h2>${rows.join('')}`;
}

function page({ title, lines, image, sections = [], button, leave }) {
  const parts = [
    `<h1 style="margin:0 0 18px;font-size:22px;color:#123d2a">${escapeHtml(title)}</h1>`,
    image &&
      `<img src="${escapeHtml(image)}" alt="" width="504" style="display:block;width:100%;height:auto;margin:0 0 18px;border-radius:12px">`,
    ...lines.map(paragraph),
    ...sections.map(sectionHtml),
    button &&
      `<p style="margin:24px 0">${link(button.url, button.label, 'display:inline-block;padding:13px 26px;border-radius:999px;background:#14803f;color:#fff;text-decoration:none;font-weight:600')}</p>`,
    `<p style="margin:28px 0 0;padding-top:16px;border-top:1px solid #dde6e0;font-size:13px;color:#526159">Give Back To Gurugram${leave ? ` · ${link(leave, 'Leave this list', 'color:#526159')}` : ''}</p>`,
  ];
  return `<div style="max-width:560px;margin:auto;padding:28px;font:16px/1.6 Arial,sans-serif;color:#17211c">${parts.filter(Boolean).join('')}</div>`;
}

const plainText = ({ lines, sections = [], button, leave }) =>
  [
    ...lines,
    ...sections.flatMap(({ title, items }) => [
      title.toUpperCase(),
      ...items.map((item) => [item.title, item.text, item.href].filter(Boolean).join('\n')),
    ]),
    button && `${button.label}: ${button.url}`,
    leave && `Leave this list: ${leave}`,
  ]
    .filter(Boolean)
    .join('\n\n');

// An email must never break the thing it is about, so problems are written down, not thrown.
// Returns true when the mail server accepted it.
// lines: paragraphs of plain text. button: { label, url }. sections: [{ title, items }] and image
// are for the newsletter. leave: the page for leaving a list; leaveAtOnce: the same for the
// "Unsubscribe" button that mail programs show.
export async function sendMail({ to, replyTo, leaveAtOnce, ...mail }) {
  const { title, button } = mail;
  const receivers = [to].flat().filter(Boolean);
  if (receivers.length === 0) return false;
  if (!transport) {
    if (!env.isTest) {
      console.log(`[mail is not set up] "${title}"`);
      if (!env.isProduction && button) console.log(`  ${button.label}: ${button.url}`);
    }
    return false;
  }
  try {
    await transport.sendMail({
      from: env.MAIL_FROM,
      to: receivers,
      replyTo,
      subject: title.replace(/[\r\n]+/g, ' '),
      text: plainText(mail),
      html: page(mail),
      headers: leaveAtOnce && {
        'List-Unsubscribe': `<${leaveAtOnce}>`,
        'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
      },
    });
    return true;
  } catch (error) {
    console.error(`Email "${title}" was not sent:`, error.message);
    return false;
  }
}

export const mailTeam = (mail) => sendMail({ ...mail, to: env.MAIL_TO });

export const pageLink = (path) => `${siteUrl}${path}`;

// A button to the admin panel, or none while ADMIN_PATH is not set.
export const adminButton = (label, path) =>
  env.ADMIN_PATH ? { label, url: pageLink(`/${env.ADMIN_PATH}${path}`) } : undefined;
