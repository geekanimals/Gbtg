import JoinBand from '@/components/sections/JoinBand';
import PageTitle from '@/components/sections/PageTitle';
import RequestForm from '@/components/forms/RequestForm';
import FeaturedStory from '@/components/stories/FeaturedStory';
import StoryList from '@/components/stories/StoryList';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import { stories } from '@/data/stories';

export const metadata = {
  title: 'Success Stories',
  description: 'Work done in Gurugram with schools, companies, hospitals and the police.',
};

const press = [1, 2, 3, 4].map((number) => `/images/press/press-${number}.jpg`);

export default function StoriesPage() {
  const [lead, ...others] = stories;
  return (
    <>
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Success Stories' }]}
        title="What was done, and who did it."
        text="Work with schools, companies, hospitals and the police across the city."
      />
      <Section flush>
        <FeaturedStory story={lead} />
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
          {press.map((image, index) => (
            <Photo
              key={image}
              src={image}
              alt={`Newspaper clipping ${index + 1} about Give Back To Gurugram`}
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
