import Breadcrumb from '@/components/ui/Breadcrumb';
import Style from '@/components/ui/Style';

const css = `
.page-title{padding-block:clamp(36px,4.4vw,64px) clamp(32px,3.4vw,48px)}
.page-title .container{display:grid;gap:22px}
.page-title__text{display:grid;gap:16px;max-width:900px}
.page-title__text p{color:var(--mute)}
`;

export default function PageTitle({ crumbs, title, text, children }) {
  return (
    <section className="page-title">
      <Style id="page-title" css={css} />
      <div className="container">
        {crumbs && <Breadcrumb items={crumbs} />}
        <div className="page-title__text">
          <h1>{title}</h1>
          {text && <p className="lead">{text}</p>}
        </div>
        {children && <div className="actions">{children}</div>}
      </div>
    </section>
  );
}
