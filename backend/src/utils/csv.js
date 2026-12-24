// A cell starting with = + - or @ would run as a formula in Excel, so it gets a quote in front.
const cell = (value) => {
  let text = value instanceof Date ? value.toISOString() : String(value ?? '');
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replaceAll('"', '""')}"`;
};

export function sendCsv(res, filename, headings, rows) {
  const lines = [headings, ...rows].map((row) => row.map(cell).join(','));
  res.attachment(filename);
  // The first character tells Excel that the file is UTF-8 (needed for Hindi and ₹).
  res.type('text/csv').send(`\uFEFF${lines.join('\r\n')}`);
}
