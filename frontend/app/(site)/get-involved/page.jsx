import RequestForm from '@/components/forms/RequestForm';
import GroupTiles from '@/components/sections/GroupTiles';
import PageCards from '@/components/sections/PageCards';
import PhotoHero from '@/components/sections/PhotoHero';
import Icon from '@/components/ui/Icon';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Style from '@/components/ui/Style';
import { problems } from '@/data/problems';
import { getInvolvePage, getPageHead, getSite } from '@/lib/content';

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

export default async function GetInvolvedPage() {
  const head = await getPageHead('get-involved');
  const [page, site] = await Promise.all([getInvolvePage(), getSite()]);
  return (
    <>
      <PhotoHero image={head.image} title={head.title} text={head.text} />
      <Section>
        <PageCards items={page.ways} />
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
              type="involve"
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
