const isLong = (field) => field.type === 'rows' || field.type === 'blocks';
const isShared = (field) => ['slug', 'order', 'published'].includes(field.name);

// Splits the fields of an entry into boxes, in their order. "Song: heading" and "Song: text" go
// together in a box "Song"; every list of entries gets a box of its own.
// Returns [{ title, help, fields }].
export function toSections(fields) {
  const sections = [];
  const rest = [];
  for (const field of fields) {
    if (isShared(field)) {
      rest.push(field);
    } else if (isLong(field)) {
      sections.push({ title: field.label, help: field.help, fields: [field] });
    } else {
      const [group, name] = field.label.includes(': ') ? field.label.split(': ') : ['', ''];
      const title = group || 'Main details';
      const shown = group ? { ...field, label: name[0].toUpperCase() + name.slice(1) } : field;
      const section = sections.find((other) => other.title === title);
      if (section) section.fields.push(shown);
      else sections.push({ title, fields: [shown] });
    }
  }
  if (rest.length > 0) sections.push({ title: 'On the website', fields: rest });
  return sections;
}
