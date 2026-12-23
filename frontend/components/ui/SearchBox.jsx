import Icon from './Icon';
import Style from './Style';

const css = `
.search-box{display:flex;min-width:0;align-items:center;gap:12px;min-height:58px;padding:0 24px;border:1px solid #b9c8bf;border-radius:999px;background:#fff}
.search-box:focus-within{outline:3px solid var(--green);outline-offset:2px}
.search-box svg{flex:none;color:var(--mute)}
.search-box input{flex:1;min-width:0;height:56px;border:0;outline:0;background:none;font:inherit}
.search-box input::placeholder{color:var(--mute)}
`;

export default function SearchBox({ label, placeholder, value, onChange }) {
  return (
    <label className="search-box">
      <Style id="search-box" css={css} />
      <Icon name="search" size={20} />
      <span className="visually-hidden">{label}</span>
      <input
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
