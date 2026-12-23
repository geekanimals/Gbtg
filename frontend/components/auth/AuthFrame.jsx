import Image from 'next/image';
import Style from '@/components/ui/Style';

const css = `
.auth-frame{display:grid;grid-template-columns:1fr 1fr;gap:24px;max-width:calc(var(--page-width) + 2*var(--side-space));margin-inline:auto;padding:24px var(--side-space)}
.auth-frame__photo{position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:flex-end;gap:14px;min-height:min(820px,calc(100vh - 140px));padding:clamp(28px,4vw,56px);border-radius:28px;overflow:hidden;color:#fff;background:#0b2418}
.auth-frame__photo img{z-index:-2;object-fit:cover}
.auth-frame__photo::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(11,36,24,.1),rgba(11,36,24,.85))}
.auth-frame__photo b{font-size:clamp(30px,3.4vw,48px);font-weight:600;line-height:1.14;letter-spacing:-.024em}
.auth-frame__form{display:grid;gap:24px;align-content:center;padding:32px clamp(8px,6vw,96px)}
.auth-frame__form h1{font-size:clamp(32px,3.2vw,44px)}
@media(max-width:900px){.auth-frame{grid-template-columns:minmax(0,1fr);padding:0}.auth-frame__photo{display:none}.auth-frame__form{padding:36px var(--side-space) 64px}}
`;

export default function AuthFrame({ children }) {
  return (
    <div className="auth-frame">
      <Style id="auth-frame" css={css} />
      <div className="auth-frame__photo">
        <Image src="/images/site/community.jpg" alt="" fill sizes="50vw" preload />
        <b>Every small action counts here.</b>
        <p>Pick a problem, do one task, see it add up.</p>
      </div>
      <div className="auth-frame__form">{children}</div>
    </div>
  );
}
