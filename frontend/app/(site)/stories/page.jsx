import JoinBand from '@/components/sections/JoinBand';
import PageTitle from '@/components/sections/PageTitle';
import RequestForm from '@/components/forms/RequestForm';
import FeaturedStory from '@/components/stories/FeaturedStory';
import StoryList from '@/components/stories/StoryList';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import { getMedia, getPageHead, getStories } from '@/lib/content';

export const metadata = {
  title: 'Success Stories',
  description: 'Work done in Gurugram with schools, companies, hospitals and the police.',
};

export default async function StoriesPage() {
  const head = await getPageHead('stories');
  const [lead, ...others] = await getStories();
  const press = (await getMedia()).filter((item) => item.kind === 'Press').slice(0, 8);
  return (
    <>
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Success Stories' }]}
        title={head.title}
        text={head.text}
      />
      <Section flush>
        {lead && <FeaturedStory story={lead} />}
        <StoryList stories={others} />
      </Section>

      <Section background="var(--mint)" id="heroes">
        <div className="split split--top">
          <div className="stack">
            <h2>Know a local hero?</h2>
            <p>
              Someone who fixes, plants, teaches or simply shows up. Tell us, and we will tell the
              city.
            </p>
          </div>
          <div className="form-panel">
            <RequestForm
              type="hero"
              subject="Local hero nomination"
              submitLabel="Nominate"
              fields={[
                { name: 'hero', label: 'Who is it?', required: true, placeholder: 'Their name' },
                {
                  name: 'why',
                  label: 'What do they do for the city?',
                  type: 'textarea',
                  required: true,
                },
                { name: 'name', label: 'Your name', required: true, autoComplete: 'name' },
                {
                  name: 'email',
                  label: 'Your email',
                  type: 'email',
                  required: true,
                  autoComplete: 'email',
                },
              ]}
            />
          </div>
        </div>
      </Section>

      <Section id="press">
        <SectionHead title="In the press" />
        <div className="grid-4 stat-pairs">
          {press.map((item) => (
            <Photo
              key={item.src}
              src={item.src}
              alt={item.title}
              ratio="3/4"
              contain
              background="var(--soft)"
              sizes="(max-width: 760px) 50vw, 300px"
            />
          ))}
        </div>
      </Section>
      <JoinBand />
    </>
  );
}
