import RequestForm from '@/components/forms/RequestForm';
import GroupTiles from '@/components/sections/GroupTiles';
import PageCards from '@/components/sections/PageCards';
import PhotoHero from '@/components/sections/PhotoHero';
import Icon from '@/components/ui/Icon';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Style from '@/components/ui/Style';
import { problems } from '@/data/problems';
import { site } from '@/data/site';

export const metadata = {
  title: 'Get Involved',
  description: 'Volunteer, partner, register your neighbourhood, host an event or donate.',
};

const css = `
.contact-lines{display:grid;gap:14px}
.contact-lines a{display:flex;align-items:center;gap:14px;min-height:44px;font-weight:500;overflow-wrap:anywhere}
.contact-lines a:hover{color:var(--green-strong);text-decoration:underline;text-underline-offset:4px}
.contact-lines svg{flex:none;color:var(--green)}
`;

const ways = [
  {
    title: 'Volunteer',
    text: 'A few hours at a drive, survey or session.',
    icon: 'hand-heart',
    href: '#write',
    linkLabel: 'Write to us',
  },
  {
    title: 'Become a partner',
    text: 'Bring your company, school or NGO.',
    icon: 'handshake',
    href: '/partners',
  },
  {
    title: 'Register your neighbourhood',
    text: 'Turn a local problem into a funded project.',
    icon: 'house',
    href: '/register-neighbourhood',
  },
  {
    title: 'Suggest a solution',
    text: 'You have seen something work. Share it.',
    icon: 'sparkles',
    href: '#write',
    linkLabel: 'Write to us',
  },
  {
    title: 'Host an event',
    text: 'Offer a school, office or park. We help you plan.',
    icon: 'calendar',
    href: '/events#host',
  },
  { title: 'Donate', text: 'Fund one fix and follow it.', icon: 'piggy-bank', href: '/donate' },
];

export default function GetInvolvedPage() {
  return (
    <>
      <PhotoHero
        image="/images/site/clean-drive.jpg"
        title="Be part of the change Gurugram needs."
        text="Give time, skills, space or funds. Start with whatever you have."
      />
      <Section>
        <PageCards items={ways} />
      </Section>
      <Section background="var(--mint)" id="write">
        <Style id="get-involved" layer="page" css={css} />
        <div className="split split--top">
          <div className="stack">
            <h2>Reach out or volunteer with us</h2>
            <p>Tell us what you would like to do, or what is wrong and where.</p>
            <div className="contact-lines">
              <a href={`mailto:${site.email}`}>
                <Icon name="mail" />
                {site.email}
              </a>
              <a href={site.phoneLink}>
                <Icon name="phone" />
                {site.phone}
              </a>
            </div>
          </div>
          <div className="form-panel">
            <RequestForm
              subject="I want to get involved"
              fields={[
                { name: 'name', label: 'Your name', required: true, autoComplete: 'name' },
                {
                  name: 'email',
                  label: 'Email',
                  type: 'email',
                  required: true,
                  autoComplete: 'email',
                },
                { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
                {
                  name: 'interest',
                  label: 'I want to',
                  type: 'select',
                  required: true,
                  options: [
                    'Volunteer',
                    'Report a problem',
                    'Suggest a solution',
                    'Partner with you',
                    'Ask a question',
                  ],
                },
                {
                  name: 'problem',
                  label: 'Problem',
                  type: 'select',
                  options: problems.map((problem) => problem.shortName),
                },
                {
                  name: 'message',
                  label: 'Message',
                  type: 'textarea',
                  required: true,
                  placeholder: 'What, where and since when',
                },
              ]}
            />
          </div>
        </div>
      </Section>
      <Section>
        <SectionHead title="Or join a group" note="Ten groups, one for each problem." />
        <GroupTiles />
      </Section>
    </>
  );
}
