import Faq from '@/components/about/Faq';
import RequestForm from '@/components/forms/RequestForm';
import JoinBand from '@/components/sections/JoinBand';
import PageCards from '@/components/sections/PageCards';
import PhotoHero from '@/components/sections/PhotoHero';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Steps from '@/components/ui/Steps';
import { guideForms } from '@/data/guideForms';
import { getGuide } from '@/lib/content';

// title and description for Google, from the same texts as the page.
export const guideMetadata = (slug) => async () => {
  const guide = await getGuide(slug);
  return { title: guide.name, description: guide.text };
};

// One guide: photo, cards, steps, what the page adds itself (children), forms and questions.
// Parts without content are left out.
export default async function GuidePage({ slug, action, children }) {
  const guide = await getGuide(slug);
  const forms = guideForms[slug] || [];
  const firstForm = forms[0]?.id || 'form';

  return (
    <>
      <PhotoHero image={guide.image} title={guide.title} text={guide.text}>
        {action || (
          <Button href={`#${firstForm}`} variant="yellow">
            {forms[0]?.submitLabel}
          </Button>
        )}
      </PhotoHero>
      {guide.cards.length > 0 && (
        <Section>
          <SectionHead title={guide.cardsTitle} />
          <PageCards items={guide.cards} columns={guide.cards.length % 3 === 0 ? 3 : 4} />
        </Section>
      )}
      {guide.steps.length > 0 && (
        <Section background="var(--mint)">
          <SectionHead title={guide.stepsTitle} />
          <Steps items={guide.steps} />
        </Section>
      )}
      {children}
      {forms.map((form, index) => (
        <Section
          key={form.type}
          id={form.id || 'form'}
          background={index % 2 ? undefined : 'var(--soft)'}
        >
          <div className="split split--top">
            <div className="stack">
              <h2>{form.title || guide.formTitle}</h2>
              <p className="muted">{form.text || guide.formText}</p>
            </div>
            <div className={`form-panel${index % 2 ? ' form-panel--line' : ''}`}>
              <RequestForm
                type={form.type}
                subject={form.title || guide.name}
                submitLabel={form.submitLabel}
                fields={form.fields}
              />
            </div>
          </div>
        </Section>
      ))}
      {guide.questions.length > 0 && <Faq questions={guide.questions} />}
      <JoinBand />
    </>
  );
}
