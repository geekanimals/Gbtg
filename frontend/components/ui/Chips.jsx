import Style from './Style';

const css = `
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chips button{min-height:42px;padding:9px 18px;border:1px solid #c4d1c9;border-radius:999px;background:#fff;font-size:14px;font-weight:500;cursor:pointer;transition:background-color .15s,color .15s}
.chips button:hover{background:var(--mint)}
.chips button[aria-pressed=true]{border-color:var(--deep);background:var(--deep);color:#fff}
`;

// Row of filter buttons. options: [{ value, label }]
export default function Chips({ label, options, value, onChange }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      <Style id="chips" css={css} />
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
