import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';

const css = `
.partner-card{display:flex;flex-direction:column;height:100%;border:1px solid var(--line);border-radius:24px;overflow:hidden;background:#fff;transition:border-color .18s}
.partner-card:hover{border-color:var(--deep)}
.partner-card__top{display:grid;gap:10px;padding:28px 32px;background:var(--group);color:#fff}
.partner-card__top p{display:flex;align-items:center;gap:12px;font-size:15px;font-weight:500}
.partner-card__body{display:grid;grid-template-columns:1fr 1fr;gap:22px 28px;align-content:start;flex:1;padding:28px 32px}
.partner-card__body b{display:block;margin-bottom:8px;font-weight:500;color:var(--green-strong)}
.partner-card__body li{font-size:15px;line-height:1.5;padding-block:4px}
.partner-card__step{display:flex;align-items:center;gap:12px;margin:0 32px;padding:20px 0 24px;border-top:1px solid var(--line);font-size:15px;font-weight:500}
.partner-card__step svg{flex:none;color:var(--green)}
@media(max-width:560px){.partner-card__top,.partner-card__body{padding:22px}.partner-card__body{grid-template-columns:1fr}.partner-card__step{margin-inline:22px}}
`;

export default function PartnerGroupCard({ group }) {
  return (
    <Link
      className="partner-card"
      href={`/partners/${group.slug}`}
      style={{ '--group': group.color }}
    >
      <Style id="partner-card" css={css} />
      <div className="partner-card__top">
        <p>
          <Icon name={group.icon} size={22} />
          {group.name}
        </p>
        <h3>{group.headline}</h3>
      </div>
      <div className="partner-card__body">
        <div>
          <b>You give</b>
          <ul>
            {group.gives.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <b>You get</b>
          <ul>
            {group.gets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="partner-card__step">
        <Icon name="flag" size={20} />
        First step: {group.firstStep}
      </p>
    </Link>
  );
}
