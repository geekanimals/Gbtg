import Style from '@/components/ui/Style';

// Colours, sizes and basic rules for the whole site. Change a colour here and it
// changes everywhere, including the ten problem colours used in data/problems.js.
const css = `
:root{
--green:#19994d;--green-strong:#14803f;--deep:#123d2a;--ink:#17211c;--mute:#526159;--line:#dde6e0;--mint:#edf6f0;--soft:#f6f8f6;--yellow:#f4c742;--red:#c22c3f;--skin:#f4d6b7;
--water:#1f6fb2;--cyber:#34408f;--air:#0c767d;--clean:#77701c;--women:#a92c6b;--united:#b5570a;--education:#6a3fa0;--hunger:#a8341f;--roads:#475569;
--radius:20px;--section-space:clamp(64px,7.2vw,104px);--page-width:1400px;--side-space:32px;--header-height:89px
}
@media(max-width:760px){:root{--side-space:20px}}
*,*::before,*::after{box-sizing:border-box}
*{margin:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{min-height:100vh;overflow-wrap:break-word;background:#fff;color:var(--ink);font-family:var(--font-poppins),system-ui,sans-serif;font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased}
h1,h2,h3,h4{font-weight:600;text-wrap:balance}
h1{font-size:clamp(36px,5.2vw,72px);line-height:1.1;letter-spacing:-.028em}
h2{font-size:clamp(29px,3.4vw,46px);line-height:1.14;letter-spacing:-.024em}
h3{font-size:clamp(19px,1.7vw,24px);line-height:1.28;letter-spacing:-.012em}
p{text-wrap:pretty}
ul,ol{padding:0;list-style:none}
a{color:inherit;text-decoration:none}
button,input,select,textarea{font:inherit;color:inherit}
button{background:none;border:0;padding:0}
img,svg,video{display:block;max-width:100%}
:focus-visible{outline:3px solid var(--green);outline-offset:3px;border-radius:6px}
.container{width:100%;max-width:calc(var(--page-width) + 2*var(--side-space));margin-inline:auto;padding-inline:var(--side-space)}
.lead{font-size:clamp(17px,1.5vw,20px);line-height:1.6}
.muted{color:var(--mute)}
.visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.grid-2,.grid-3,.grid-4{display:grid;gap:24px}
.grid-2{grid-template-columns:repeat(auto-fit,minmax(min(100%,max(440px,(100% - 24px)/2)),1fr))}
.grid-3{grid-template-columns:repeat(auto-fill,minmax(min(100%,max(310px,(100% - 48px)/3)),1fr))}
.grid-4{grid-template-columns:repeat(auto-fit,minmax(min(100%,max(230px,(100% - 72px)/4)),1fr))}
.split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(28px,5.5vw,80px);align-items:center}
.split--top{align-items:start}
.stack{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;justify-items:start;align-content:start}
.stack>p,.stack>ul,.stack>ol,.stack>div{width:100%}
.actions{display:flex;flex-wrap:wrap;gap:12px}
.actions--center{justify-content:center}
.form-panel{padding:clamp(22px,2.8vw,40px);border-radius:24px;background:#fff}
.form-panel--soft{background:var(--soft)}
.form-panel--line{border:1px solid var(--line)}
@media(max-width:860px){.split{grid-template-columns:minmax(0,1fr)}}
@media(max-width:560px){.stat-pairs{grid-template-columns:repeat(2,minmax(0,1fr))}}
/* tablets: even rows, no single card left over */
@media(min-width:561px) and (max-width:1023px){.grid-4{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:720px) and (max-width:1100px){.section .grid-3{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}}
/* very small phones */
@media(max-width:374px){h1{font-size:28px}h2{font-size:25px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
`;

export default function GlobalStyle() {
  return <Style id="global" layer="base" css={css} />;
}
