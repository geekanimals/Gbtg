import Link from 'next/link';
import Icon from './Icon';
import Style from './Style';

const css = `
.button{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:14px 28px;border:1.5px solid transparent;border-radius:999px;font-weight:500;font-size:16px;line-height:1.3;text-align:center;cursor:pointer;transition:background-color .18s,color .18s,border-color .18s}
.button--small{min-height:44px;padding:9px 20px;font-size:14px}
.button--full{width:100%}
.button--primary{background:var(--green-strong);color:#fff}
.button--primary:hover{background:var(--deep)}
.button--dark{background:var(--deep);color:#fff}
.button--dark:hover{background:#0b2418}
.button--yellow{background:var(--yellow);color:var(--ink)}
.button--yellow:hover{background:#ffda6b}
.button--white{background:#fff;color:var(--deep)}
.button--white:hover{background:var(--mint)}
.button--danger{background:var(--red);color:#fff}
.button--danger:hover{background:#8d1b2b}
.button--line{border-color:#b9c8bf;color:var(--ink);background:transparent}
.button--line:hover{border-color:var(--deep);background:var(--mint)}
.button--ghost{border-color:rgba(255,255,255,.8);color:#fff}
.button--ghost:hover{background:#fff;color:var(--deep)}
.button:disabled{opacity:.55;cursor:not-allowed}
`;

// /api addresses are files from the backend, not pages.
const isOutside = (href) => /^(https?:|mailto:|tel:|\/api\/)/.test(href);

// A link when it has href, a real <button> when it does not.
export default function Button({
  href,
  variant = 'primary',
  icon,
  small = false,
  full = false,
  children,
  ...rest
}) {
  const className = [
    'button',
    `button--${variant}`,
    small && 'button--small',
    full && 'button--full',
  ]
    .filter(Boolean)
    .join(' ');
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} size={18} />}
    </>
  );

  return (
    <>
      <Style id="button" css={css} />
      {!href && (
        <button type="button" className={className} {...rest}>
          {content}
        </button>
      )}
      {href && isOutside(href) && (
        <a
          className={className}
          href={href}
          {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
          {...rest}
        >
          {content}
        </a>
      )}
      {href && !isOutside(href) && (
        <Link className={className} href={href} {...rest}>
          {content}
        </Link>
      )}
    </>
  );
}
