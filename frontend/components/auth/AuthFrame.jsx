import Image from 'next/image';
import Style from '@/components/ui/Style';

const css = `
.auth-frame{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;max-width:calc(var(--page-width) + 2*var(--side-space));margin-inline:auto;padding:24px var(--side-space)}
.auth-frame__side{position:sticky;top:calc(var(--header-height) + 24px);display:grid;grid-template-rows:minmax(0,1fr) auto;align-self:start;height:min(780px,calc(100vh - var(--header-height) - 48px));min-height:520px;border-radius:28px;overflow:hidden;background:var(--deep);color:#fff}
.auth-frame__photo{position:relative}
.auth-frame__photo img{object-fit:cover}
.auth-frame__words{display:grid;gap:8px;padding:clamp(24px,2.4vw,36px)}
.auth-frame__words b{font-size:clamp(24px,2.2vw,32px);font-weight:600;line-height:1.2;letter-spacing:-.02em}
.auth-frame__words p{color:rgba(255,255,255,.82)}
.auth-frame__form{display:grid;grid-template-columns:minmax(0,440px);gap:24px;align-content:center;justify-content:center;padding-block:24px}
.auth-frame__form h1{font-size:clamp(30px,2.8vw,40px);line-height:1.15}
.auth-frame__form h1+p{margin-top:8px}
.auth-frame .field :is(input,select){border-radius:14px}
.auth-frame .field input:autofill{-webkit-text-fill-color:var(--ink);box-shadow:inset 0 0 0 100px #fff}
.auth-frame .field input:autofill::first-line{font-family:var(--font-poppins),system-ui,sans-serif;font-size:16px}
@media(max-width:900px){.auth-frame{grid-template-columns:minmax(0,1fr);padding:0 var(--side-space)}.auth-frame__side{display:none}.auth-frame__form{grid-template-columns:minmax(0,520px);padding-block:36px 64px}}
`;

export default function AuthFrame({ children }) {
  return (
    <div className="auth-frame">
      <Style id="auth-frame" css={css} />
      <div className="auth-frame__side">
        <div className="auth-frame__photo">
          <Image src="/images/site/community.jpg" alt="" fill sizes="50vw" preload />
        </div>
        <div className="auth-frame__words">
          <b>Every small action counts here.</b>
          <p>Pick a problem, do one task, see it add up.</p>
        </div>
      </div>
      <div className="auth-frame__form">{children}</div>
    </div>
  );
}
