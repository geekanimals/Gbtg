import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';

const css = `
.call-band{display:flex;align-items:center;gap:20px;padding:clamp(22px,2.4vw,34px);border-radius:var(--radius);background:var(--call-bg);color:#fff;font-size:clamp(17px,1.7vw,23px);font-weight:600;line-height:1.45}
.call-band svg{flex:none;color:var(--yellow)}
.call-band a{text-decoration:underline;text-underline-offset:4px;white-space:nowrap}
`;

// Strip with an emergency number.
export default function CallBand({ color, children }) {
  return (
    <div className="call-band" style={{ '--call-bg': color }}>
      <Style id="call-band" css={css} />
      <Icon name="phone" size={32} />
      <p>{children}</p>
    </div>
  );
}
