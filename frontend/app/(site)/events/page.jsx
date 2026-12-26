import RequestForm from '@/components/forms/RequestForm';
import UpcomingEvents from '@/components/events/UpcomingEvents';
import EventCard from '@/components/sections/EventCard';
import JoinBand from '@/components/sections/JoinBand';
import PhotoHero from '@/components/sections/PhotoHero';
import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import TickList from '@/components/ui/TickList';
import { problems } from '@/data/problems';
import { getEvents, getInvolvePage, getPageHead, getSite } from '@/lib/content';
import { hasEnded } from '@/lib/events';

// Checks every hour which events are over.
export const revalidate = 3600;

export const metadata = {
  title: 'Events',
  description: 'Clean-ups, walks, workshops and city gatherings in Gurugram.',
};

export default async function EventsPage() {
  const head = await getPageHead('events');
  const [{ eventPhotos }, site] = await Promise.all([getInvolvePage(), getSite()]);
  const pastEvents = (await getEvents()).filter(hasEnded);
  return (
    <>
      <PhotoHero image={head.image} title={head.title} text={head.text}>
        <Button href="#host" variant="yellow">
          Host an event
        </Button>
      </PhotoHero>

      <Section id="upcoming">
        <SectionHead title="Coming up" />
        <UpcomingEvents />
      </Section>

      <Section flush id="past">
        <SectionHead title="What we have done together" />
        <div className="grid-3">
          {pastEvents.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>
      </Section>

      <Section background="var(--mint)" id="host">
        <div className="split split--top">
          <div className="stack">
            <h2>Host an event with us</h2>
            <p>
              Schools, offices, RWAs and malls can host. We help with the plan, partners and
              volunteers.
            </p>
            <TickList
              items={[
                'Tell us the place and problem',
                'We call you to plan it',
                'It goes live on this page',
              ]}
            />
          </div>
          <div className="form-panel">
            <RequestForm
              type="host-event"
              subject="I want to host an event"
              submitLabel="Send request"
              fields={[
                { name: 'name', label: 'Your name', required: true, autoComplete: 'name' },
                {
                  name: 'organisation',
                  label: 'Organisation',
                  placeholder: 'School, office or RWA',
                  autoComplete: 'organization',
                },
                {
                  name: 'phone',
                  label: 'Phone',
                  type: 'tel',
                  required: true,
                  autoComplete: 'tel',
                },
                {
                  name: 'problem',
                  label: 'Which problem is it about?',
                  type: 'select',
                  options: problems.map((p) => p.shortName),
                },
                {
                  name: 'plan',
                  label: 'What would you like to host?',
                  type: 'textarea',
                  required: true,
                  placeholder: 'A clean-up, a cyber session…',
                },
              ]}
            />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead title="From the ground" />
        <div className="grid-4 stat-pairs">
          {eventPhotos.map(({ image }) => (
            <Photo key={image} src={image} ratio="1/1" sizes="(max-width: 560px) 50vw, 300px" />
          ))}
        </div>
      </Section>

      <JoinBand
        title={
          <>
            Share your day with #GiveBackTo
            <wbr />
            Gurugram
          </>
        }
        text="Tag us and your photo may appear on our pages."
      >
        <Button href={site.socials[0]?.href || '/media'} variant="yellow">
          {site.socials[0] ? `Open ${site.socials[0].label}` : 'See our photos'}
        </Button>
      </JoinBand>
    </>
  );
}
