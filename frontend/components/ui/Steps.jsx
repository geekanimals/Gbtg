import Style from './Style';

const css = `
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:32px;counter-reset:step}
.steps li{display:grid;gap:10px;align-content:start;counter-increment:step}
.steps li::before{content:counter(step);display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:var(--green-strong);color:#fff;font-weight:600;font-size:18px}
.steps p{color:var(--mute)}
@media(max-width:760px){.steps{gap:22px}.steps li{grid-template-columns:44px 1fr;column-gap:16px;row-gap:4px}.steps li::before{grid-row:span 2}.steps li>*{grid-column:2}}
`;

export default function Steps({ items }) {
  return (
    <ol className="steps">
      <Style id="steps" css={css} />
      {items.map((step) => (
        <li key={step.title}>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
