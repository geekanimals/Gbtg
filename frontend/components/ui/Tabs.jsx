'use client';

import Style from './Style';

const css = `
.tabs{display:flex;gap:28px;border-bottom:1px solid var(--line);overflow-x:auto;scrollbar-width:none}
.tabs button{flex:none;min-height:48px;margin-bottom:-1px;padding:10px 0;border-bottom:3px solid transparent;font-weight:500;color:var(--mute);cursor:pointer}
.tabs button:hover{color:var(--ink)}
.tabs button[aria-pressed=true]{border-color:var(--green-strong);color:var(--green-strong)}
@media(max-width:480px){.tabs{gap:22px}}
`;

// Switches between parts of one page. options: [{ value, label }]
export default function Tabs({ label, options, value, onChange }) {
  return (
    <div className="tabs" role="group" aria-label={label}>
      <Style id="tabs" css={css} />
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
