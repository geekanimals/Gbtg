import Button from '@/components/ui/Button';
import Style from '@/components/ui/Style';
import TickList from '@/components/ui/TickList';

const css = `
.give-get{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:20px}
@media(min-width:640px) and (max-width:1000px){.give-get{grid-template-columns:1fr 1fr}.give-get__first{grid-column:1/-1}}
.give-get>div{display:flex;flex-direction:column;align-items:flex-start;gap:20px;padding:clamp(26px,3vw,40px);border-radius:24px}
.give-get h3{font-size:clamp(25px,2.4vw,32px)}
.give-get__give{background:var(--deep);color:#fff}
.give-get__give h3{color:var(--yellow)}
.give-get__get{background:var(--yellow)}
.give-get__first{background:var(--mint)}
.give-get__first h3{color:var(--green-strong)}
.give-get__first p{font-weight:500}
.give-get__first .button{margin-top:auto}
`;

export default function GiveAndGet({ group, startHref = '/get-involved' }) {
  return (
    <div className="give-get">
      <Style id="give-get" css={css} />
      <div className="give-get__give">
        <h3>You give</h3>
        <TickList items={group.gives} color="var(--yellow)" />
      </div>
      <div className="give-get__get">
        <h3>You get</h3>
        <TickList items={group.gets} color="var(--deep)" />
      </div>
      <div className="give-get__first">
        <h3>First step</h3>
        <p>{group.firstStep}</p>
        <Button href={startHref}>Get started</Button>
      </div>
    </div>
  );
}
