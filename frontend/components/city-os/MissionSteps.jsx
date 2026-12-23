import Icon from '@/components/ui/Icon';
import Style from '@/components/ui/Style';
import { missionSteps } from '@/data/cityOs';

const css = `
.mission-steps{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:10px}
.mission-steps li{display:grid;gap:10px;align-content:start;padding:16px 12px;border-radius:14px;background:var(--mint)}
.mission-steps svg{color:var(--green)}
.mission-steps b{display:block;font-size:15px;font-weight:600}
.mission-steps span{display:block;font-size:13px;line-height:1.4;color:var(--mute)}
.mission-steps li[aria-current]{background:var(--green-strong);color:#fff}
.mission-steps li[aria-current] :is(svg,span){color:#fff}
@media(max-width:1300px){.mission-steps{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:560px){.mission-steps{grid-template-columns:repeat(2,minmax(0,1fr))}}
`;

// current: name of the step the mission is on, for example "Ask".
export default function MissionSteps({ current }) {
  return (
    <ol className="mission-steps">
      <Style id="mission-steps" css={css} />
      {missionSteps.map((step) => (
        <li key={step.title} aria-current={step.title === current ? 'step' : undefined}>
          <Icon name={step.icon} size={20} />
          <div>
            <b>{step.title}</b>
            <span>{step.text}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}
