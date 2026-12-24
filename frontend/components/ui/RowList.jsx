import Link from 'next/link';
import IconBadge from './IconBadge';
import Style from './Style';

const css = `
.row-list li{border-bottom:1px solid var(--line)}
.row-list li:last-child{border-bottom:0}
.row-list__row{display:flex;align-items:center;gap:14px;padding:14px 0}
.row-list__text{flex:1;min-width:0}
.row-list__text b{display:block;font-weight:500;line-height:1.4}
.row-list__text span{display:block;font-size:14px;line-height:1.5;color:var(--mute)}
a.row-list__row:hover b{color:var(--green-strong);text-decoration:underline;text-underline-offset:3px}
`;

// rows: [{ icon, color, title, text, href, end, key }]; key only when titles repeat
export default function RowList({ rows }) {
  return (
    <ul className="row-list">
      <Style id="row-list" css={css} />
      {rows.map((row) => {
        const content = (
          <>
            <IconBadge name={row.icon} size={42} color={row.color} square />
            <span className="row-list__text">
              <b>{row.title}</b>
              {row.text && <span>{row.text}</span>}
            </span>
            {row.end}
          </>
        );
        return (
          <li key={row.key ?? row.title}>
            {row.href ? (
              <Link className="row-list__row" href={row.href}>
                {content}
              </Link>
            ) : (
              <div className="row-list__row">{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
