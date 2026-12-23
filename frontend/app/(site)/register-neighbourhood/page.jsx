import RequestForm from '@/components/forms/RequestForm';
import PhotoHero from '@/components/sections/PhotoHero';
import Button from '@/components/ui/Button';
import IconBadge from '@/components/ui/IconBadge';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Style from '@/components/ui/Style';
import TickList from '@/components/ui/TickList';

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

const types = [
  { icon: 'house', label: 'Communities & RWAs' },
  { icon: 'school', label: 'Schools & colleges' },
  { icon: 'building-2', label: 'Corporates & associations' },
  { icon: 'store', label: 'Local bodies & businesses' },
  { icon: 'hand-heart', label: 'NGOs & organisations' },
];

const steps = [
  { title: 'Register', text: 'Tell us who you are and one local need.' },
  { title: 'Meet the team', text: 'We visit and listen.' },
  { title: 'Map asks and gives', text: 'What you need, what you can offer.' },
  { title: 'Spot the project', text: 'Choose the idea with the best chance.' },
  { title: 'Write the proposal', text: 'Budget, owner and expected change.' },
  { title: 'Meet partners and funders', text: 'Selected projects are presented.' },
];

export default function RegisterNeighbourhoodPage() {
  return (
    <>
      <Style id="hood" layer="page" css={css} />
      <PhotoHero
        image="/images/problems/united-1.jpg"
        title="Bring your neighbourhood’s ideas to life."
        text="A six-month programme with Neighbourhoods of the Future, for 20 to 25 communities."
      >
        <Button href="#register" variant="yellow">
          Register your neighbourhood
        </Button>
      </PhotoHero>

      <Section>
        <SectionHead title="What counts as a neighbourhood" />
        <ul className="hood-types">
          {types.map((type) => (
            <li key={type.label}>
              <IconBadge name={type.icon} background="var(--green-strong)" color="#fff" />
              {type.label}
            </li>
          ))}
        </ul>
      </Section>

      <Section background="var(--deep)" color="#fff">
        <SectionHead onDark title="From problem to project" />
        <ol className="hood-steps">
          {steps.map((step) => (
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
            <TickList
              items={[
                'One local contact',
                'At least two group conversations',
                'Clarity on what your area needs',
                'Openness to working together',
              ]}
            />
            <div className="hood-note">
              <b>Good to know</b>
              <p>
                Joining does not guarantee funding. We help you shape a strong project and meet the
                right people.
              </p>
            </div>
          </div>
          <div className="form-panel form-panel--soft">
            <RequestForm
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
                  options: types.map((type) => type.label),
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
