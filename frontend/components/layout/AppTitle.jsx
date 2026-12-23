import Style from '@/components/ui/Style';

const css = `
.app-title{display:flex;align-items:flex-end;justify-content:space-between;gap:16px 24px;flex-wrap:wrap}
.app-title h1{font-size:clamp(28px,2.8vw,38px);line-height:1.2;letter-spacing:-.02em}
.app-title p{margin-top:6px;color:var(--mute);max-width:640px}
`;

export default function AppTitle({ title, text, children }) {
  return (
    <div className="app-title">
      <Style id="app-title" css={css} />
      <div>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
      {children}
    </div>
  );
}
