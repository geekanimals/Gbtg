import Link from 'next/link';
import Icon from './Icon';
import Style from './Style';

const css = `
.text-link{display:inline-flex;align-items:center;gap:8px;min-height:32px;font-weight:500;color:var(--link-color,var(--green-strong))}
.text-link svg{transition:transform .18s;flex:none}
.text-link:hover{text-decoration:underline;text-underline-offset:4px}
.text-link:hover svg{transform:translateX(3px)}
`;

export default function TextLink({ href, color, children }) {
  return (
    <>
      <Style id="text-link" css={css} />
      <Link className="text-link" href={href} style={{ '--link-color': color }}>
        {children}
        <Icon name="arrow-right" size={18} />
      </Link>
    </>
  );
}
