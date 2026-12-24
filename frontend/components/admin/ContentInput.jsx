'use client';

import Field from '@/components/forms/Field';
import Style from '@/components/ui/Style';
import EntryList from './EntryList';
import ImageInput from './ImageInput';

const css = `
.input-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 24px;align-items:start}
.input-grid>*{grid-column:1/-1;min-width:0}
.input-grid>.input-grid__half{grid-column:auto}
.content-check{display:flex;align-items:center;gap:12px;min-height:44px;font-weight:500;cursor:pointer}
.content-check input{width:22px;height:22px;accent-color:var(--green-strong)}
.block-input{display:grid;gap:18px}
.block-input .field:first-child{max-width:240px}
@media(max-width:700px){.input-grid>.input-grid__half{grid-column:1/-1}}
`;

const blockTypes = [
  { value: 'p', label: 'Paragraph' },
  { value: 'h', label: 'Heading' },
  { value: 'li', label: 'Bullet list' },
  { value: 'ol', label: 'Numbered list' },
];
const isListType = (type) => type === 'li' || type === 'ol';
const toLines = (text) => text.split('\n');

// The backend stores dates as 2027-08-22T13:30:00Z; these inputs want the local time.
const toLocal = (value) => {
  const date = new Date(value);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString();
};

// How a stored value becomes the text of its input, and back.
const convert = {
  date: { show: (value) => (value ? String(value).slice(0, 10) : '') },
  datetime: {
    type: 'datetime-local',
    show: (value) => (value ? toLocal(value).slice(0, 16) : ''),
    read: (text) => (text ? new Date(text).toISOString() : ''),
  },
  list: { type: 'textarea', show: (value) => (value || []).join('\n'), read: toLines },
  link: { type: 'text' },
};

function BlockInput({ block, onChange }) {
  const isList = isListType(block.type);
  const text = isList ? block.items.join('\n') : block.text;
  const make = (type, words) =>
    isListType(type) ? { type, items: toLines(words) } : { type, text: words };
  return (
    <div className="block-input">
      <Field
        label="Kind"
        type="select"
        required
        options={blockTypes}
        value={block.type}
        defaultValue={undefined}
        onChange={(event) => onChange(make(event.target.value, text))}
      />
      <Field
        label={isList ? 'Points, one per line' : 'Text'}
        type="textarea"
        required
        rows={block.type === 'h' ? 2 : 7}
        value={text}
        onChange={(event) => onChange(make(block.type, event.target.value))}
      />
    </div>
  );
}

// The line of a closed entry: its first text.
function titleOf(row, fields) {
  const named = fields.find(
    (field) => ['text', 'textarea'].includes(field.type) && row[field.name],
  );
  return named ? row[named.name] : row.image || row.photo || '';
}

const isHalf = (field) =>
  ['text', 'select', 'number', 'date', 'datetime', 'email'].includes(field.type);

// The right input for one field from backend/src/content.
function ContentInput({ field, value, error, onChange }) {
  if (field.type === 'blocks') {
    return (
      <EntryList
        items={value || []}
        toTitle={(block) => ({
          title: isListType(block.type) ? block.items.join(', ') : block.text,
          kind: blockTypes.find((type) => type.value === block.type).label,
        })}
        adds={blockTypes.map((type) => ({
          label: type.label,
          make: () =>
            isListType(type.value)
              ? { type: type.value, items: [''] }
              : { type: type.value, text: '' },
        }))}
        onChange={onChange}
      >
        {(block, change) => <BlockInput block={block} onChange={change} />}
      </EntryList>
    );
  }

  if (field.type === 'rows') {
    return (
      <EntryList
        items={value || []}
        toTitle={(row) => ({ title: titleOf(row, field.fields) })}
        adds={[{ label: 'Add', make: () => ({}) }]}
        onChange={onChange}
      >
        {(row, change) => (
          <InputGrid
            fields={field.fields}
            values={row}
            onChange={(name, changed) => change({ ...row, [name]: changed })}
          />
        )}
      </EntryList>
    );
  }

  if (field.type === 'image' || field.type === 'file') {
    return <ImageInput field={field} value={value} error={error} onChange={onChange} />;
  }

  if (field.type === 'boolean') {
    return (
      <label className="content-check">
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => onChange(event.target.checked)}
        />
        {field.label}
      </label>
    );
  }

  const {
    type = field.type,
    show = (shown) => shown,
    read = (text) => text,
  } = convert[field.type] || {};
  const isText = field.type === 'text' || field.type === 'textarea';
  return (
    <Field
      label={field.label}
      type={type}
      required={field.required}
      options={field.options}
      help={field.help}
      error={error}
      min={field.min}
      max={field.type === 'number' ? field.max : undefined}
      maxLength={isText ? field.max : undefined}
      rows={type === 'textarea' ? 4 : undefined}
      step={field.type === 'number' ? 'any' : undefined}
      value={show(value) ?? ''}
      defaultValue={undefined}
      onChange={(event) => onChange(read(event.target.value))}
    />
  );
}

// Several inputs in two columns: short ones side by side, long ones over the whole width.
export default function InputGrid({ fields, values, errors = {}, onChange }) {
  return (
    <div className="input-grid">
      <Style id="content-input" css={css} />
      {fields.map((field, index) => {
        // A short input stands alone when its neighbours are long.
        const hasPartner = [fields[index - 1], fields[index + 1]].some(
          (next) => next && isHalf(next),
        );
        return (
          <div
            key={field.name}
            className={isHalf(field) && hasPartner ? 'input-grid__half' : undefined}
          >
            <ContentInput
              field={field}
              value={values[field.name]}
              error={errors[field.name]}
              onChange={(value) => onChange(field.name, value)}
            />
          </div>
        );
      })}
    </div>
  );
}
