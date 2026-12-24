import Style from '@/components/ui/Style';

const css = `
.field{display:grid;gap:8px}
.field__label{font-size:14px;font-weight:500}
.field__label i{font-style:normal;font-weight:400;color:var(--mute)}
.field input,.field select,.field textarea{width:100%;min-height:52px;padding:13px 16px;border:1px solid #b9c8bf;border-radius:12px;background-color:#fff}
.field select{appearance:none;padding-right:44px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' fill='none' stroke='%2314241b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' viewBox='0 0 24 24'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center}
.field textarea{min-height:120px;resize:vertical}
.field input::placeholder,.field textarea::placeholder{color:#66736b}
.field input:focus,.field select:focus,.field textarea:focus{outline:3px solid var(--green);outline-offset:1px;border-color:var(--green)}
.field input:user-invalid,.field select:user-invalid,.field textarea:user-invalid{border-color:var(--red)}
.field__error{font-size:14px;font-weight:500;color:var(--red)}
.field__help{font-size:14px;color:var(--mute)}
`;

// isFilter: leaves out the word "optional".
// type: "text" (default), "email", "tel", "number", "date", "textarea" or "select"
// (options: texts, or { value, label })
export default function Field({
  label,
  type = 'text',
  options,
  help,
  error,
  required,
  isFilter = false,
  ...input
}) {
  const shared = { required, ...input, 'aria-invalid': error ? true : undefined };
  return (
    <label className="field">
      <Style id="field" css={css} />
      <span className="field__label">
        {label} {!required && !isFilter && <i>(optional)</i>}
      </span>
      {type === 'textarea' && <textarea rows={4} {...shared} />}
      {type === 'select' && (
        <select defaultValue="" {...shared}>
          <option value="" disabled={required}>
            {input.placeholder || 'Choose one'}
          </option>
          {options.map((option) => (
            <option key={option.value ?? option} value={option.value ?? option}>
              {option.label ?? option}
            </option>
          ))}
        </select>
      )}
      {type !== 'textarea' && type !== 'select' && <input type={type} {...shared} />}
      {error && <span className="field__error">{error}</span>}
      {help && <span className="field__help">{help}</span>}
    </label>
  );
}
