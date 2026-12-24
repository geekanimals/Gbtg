import RequestForm from '@/components/forms/RequestForm';
import PhotoHero from '@/components/sections/PhotoHero';
import Button from '@/components/ui/Button';
import IconBadge from '@/components/ui/IconBadge';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Style from '@/components/ui/Style';
import TickList from '@/components/ui/TickList';
import { getNeighbourhoodPage, getPageHead } from '@/lib/content';

export const metadata = {
  title: 'Register Your Neighbourhood',
  description: 'A six-month programme that turns a neighbourhood’s ideas into projects.',
};

const css = `
.hood-types{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:16px}
.hood-types li{display:grid;gap:18px;justify-items:start;padding:24px;border-radius:var(--radius);background:var(--mint);font-size:18px;font-weight:600;line-height:1.35}
.hood-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:36px 40px;counter-reset:hood}
.hood-steps li{display:grid;grid-template-columns:44px 1fr;gap:4px 14px;counter-increment:hood}
.hood-steps li::before{content:counter(hood);grid-row:span 2;font-size:46px;font-weight:600;line-height:1;color:var(--yellow)}
.hood-note{padding:24px;border-radius:var(--radius);background:var(--yellow)}
.hood-note b{font-weight:600}
`;

export default async function RegisterNeighbourhoodPage() {
  const head = await getPageHead('register-neighbourhood');
  const page = await getNeighbourhoodPage();
  return (
    <>
      <Style id="hood" layer="page" css={css} />
      <PhotoHero image={head.image} title={head.title} text={head.text}>
        <Button href="#register" variant="yellow">
          Register your neighbourhood
        </Button>
      </PhotoHero>

      <Section>
        <SectionHead title="What counts as a neighbourhood" />
        <ul className="hood-types">
          {page.types.map((type) => (
            <li key={type.title}>
              <IconBadge name={type.icon} background="var(--green-strong)" color="#fff" />
              {type.title}
            </li>
          ))}
        </ul>
      </Section>

      <Section background="var(--deep)" color="#fff">
        <SectionHead onDark title="From problem to project" />
        <ol className="hood-steps">
          {page.steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="register">
        <div className="split split--top">
          <div className="stack">
            <h2>What we need from you</h2>
            <TickList items={page.needs} />
            <div className="hood-note">
              <b>Good to know</b>
              <p>{page.note}</p>
            </div>
          </div>
          <div className="form-panel form-panel--soft">
            <RequestForm
              type="neighbourhood"
              subject="Neighbourhood registration"
              submitLabel="Register"
              fields={[
                {
                  name: 'neighbourhood',
                  label: 'Neighbourhood or group',
                  required: true,
                  placeholder: 'For example, Sector 45 RWA',
                },
                {
                  name: 'type',
                  label: 'What kind of group is it?',
                  type: 'select',
                  required: true,
                  options: page.types.map((type) => type.title),
                },
                { name: 'name', label: 'Your name', required: true, autoComplete: 'name' },
                { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
                { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
                {
                  name: 'need',
                  label: 'One problem worth solving',
                  type: 'textarea',
                  required: true,
                  placeholder: 'What, where and since when',
                },
              ]}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
