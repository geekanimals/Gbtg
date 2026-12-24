import Icon from './Icon';
import Style from './Style';

const css = `
.icon-button{display:inline-flex;align-items:center;justify-content:center;flex:none;width:44px;height:44px;border-radius:12px;color:var(--mute);cursor:pointer}
.icon-button:hover:not(:disabled){background:var(--mint);color:var(--ink)}
.icon-button:disabled{opacity:.3;cursor:default}
`;

// A small button with only a picture. label is read out and shown when the mouse rests on it.
export default function IconButton({ name, label, ...rest }) {
  return (
    <button type="button" className="icon-button" aria-label={label} title={label} {...rest}>
      <Style id="icon-button" css={css} />
      <Icon name={name} size={18} />
    </button>
  );
}
