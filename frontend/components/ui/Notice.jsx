import Icon from './Icon';
import Style from './Style';

const css = `
.notice{display:flex;align-items:flex-start;gap:12px;padding:16px 20px;border-radius:14px;background:#fdf1cd;font-size:15px;line-height:1.5}
.notice svg{flex:none;margin-top:1px}
.notice--error{background:#fbe7ea;color:#8d1b2b}
.notice--good{background:#dff1e6;color:#0f4a2b}
.notice :is(a,button){font-weight:500;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
`;

const icons = { info: 'circle-alert', error: 'circle-alert', good: 'circle-check' };

// A short message in a coloured box. tone: "info", "error" or "good".
export default function Notice({ tone = 'info', children }) {
  return (
    <div className={`notice notice--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <Style id="notice" css={css} />
      <Icon name={icons[tone]} size={20} />
      <div>{children}</div>
    </div>
  );
}
