import Image from 'next/image';
import Style from './Style';

const css = `
.photo{position:relative;overflow:hidden;border-radius:var(--radius);background:var(--mint);aspect-ratio:var(--photo-ratio,4/3)}
.photo img{object-fit:cover}
.photo--contain{background:var(--photo-bg,#fff)}
.photo--contain img{object-fit:contain}
.photo--fill{aspect-ratio:auto;height:100%;min-height:var(--photo-min,240px)}
.photo--square-corners{border-radius:0}
`;

// Photo in a fixed shape. `ratio` like "4/3"; `fill` stretches to the height of its row.
// alt="" is right for photos that only decorate the text beside them.
export default function Photo({
  src,
  alt = '',
  ratio,
  fill = false,
  contain = false,
  squareCorners = false,
  minHeight,
  background,
  sizes = '(max-width: 760px) 100vw, 50vw',
  priority = false,
}) {
  const className = [
    'photo',
    contain && 'photo--contain',
    fill && 'photo--fill',
    squareCorners && 'photo--square-corners',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <div
      className={className}
      style={{ '--photo-ratio': ratio, '--photo-min': minHeight, '--photo-bg': background }}
    >
      <Style id="photo" css={css} />
      <Image src={src} alt={alt} fill sizes={sizes} preload={priority} />
    </div>
  );
}
