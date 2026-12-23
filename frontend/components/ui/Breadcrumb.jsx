import Link from 'next/link';
import Icon from './Icon';
import Style from './Style';

const css = `
.breadcrumb ol{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;font-size:14px;color:var(--mute)}
.breadcrumb li{display:flex;align-items:center;gap:8px}
.breadcrumb a{padding-block:6px}
.breadcrumb a:hover{color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.breadcrumb [aria-current]{color:var(--ink);font-weight:500}
`;

// items: [{ label, href }], the last one is the current page and has no href.
export default function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Style id="breadcrumb" css={css} />
      <ol>
        {items.map((item, index) => (
          <li key={item.label}>
            {index > 0 && <Icon name="chevron-right" size={14} />}
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
