import Image from 'next/image';
import Style from '@/components/ui/Style';

const css = `
.photo-hero{padding:24px var(--side-space) 0}
.photo-hero__box{position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:flex-end;gap:clamp(18px,2vw,28px);max-width:var(--page-width);min-height:clamp(480px,42vw,560px);margin-inline:auto;padding:clamp(24px,5vw,72px);border-radius:28px;overflow:hidden;color:#fff;background:#0b2418}
.photo-hero--tall .photo-hero__box{min-height:clamp(560px,48vw,700px)}
.photo-hero img{z-index:-2;object-fit:cover}
.photo-hero__box::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(11,36,24,.9),rgba(11,36,24,.62) 45%,rgba(11,36,24,.12) 85%)}
.photo-hero__text{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;max-width:780px}
@media(max-width:400px) and (min-width:375px){.photo-hero h1{font-size:33px}}
.photo-hero--tall h1{font-size:clamp(42px,6.1vw,88px);line-height:1.04}
@media(max-width:374px){.photo-hero--tall h1{font-size:36px}.photo-hero__box{padding:20px}}
@media(max-width:760px){.photo-hero{padding-top:16px}.photo-hero__box::after{background:linear-gradient(180deg,rgba(11,36,24,.2),rgba(11,36,24,.55) 40%,rgba(11,36,24,.94))}}
`;

// Large photo with the page title on it. `badge` sits above the title, children are the buttons.
export default function PhotoHero({ image, title, text, badge, tall = false, children }) {
  return (
    <section className={`photo-hero${tall ? ' photo-hero--tall' : ''}`}>
      <Style id="photo-hero" css={css} />
      <div className="photo-hero__box">
        <Image src={image} alt="" fill preload sizes="100vw" />
        {badge}
        <div className="photo-hero__text">
          <h1>{title}</h1>
          {text && <p className="lead">{text}</p>}
        </div>
        {children && <div className="actions">{children}</div>}
      </div>
    </section>
  );
}
