import { notFound } from 'next/navigation';
import EventAction from '@/components/events/EventAction';
import EventCard from '@/components/sections/EventCard';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Icon from '@/components/ui/Icon';
import Photo from '@/components/ui/Photo';
import RichText from '@/components/ui/RichText';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Style from '@/components/ui/Style';
import { getEvents } from '@/lib/content';

const css = `
.event-facts{display:grid;gap:14px}
.event-facts li{display:flex;align-items:center;gap:14px;font-weight:500}
.event-facts svg{flex:none;color:var(--green)}
.event-body{max-width:820px}
`;

export const revalidate = 3600;

const findEvent = async (params) => {
  const { slug } = await params;
  return (await getEvents()).find((event) => event.slug === slug);
};

export async function generateStaticParams() {
  return (await getEvents()).map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }) {
  const event = await findEvent(params);
  return event
    ? { title: event.title, description: event.summary, openGraph: { images: [event.image] } }
    : {};
}

export default async function EventPage({ params }) {
  const event = await findEvent(params);
  if (!event) notFound();
  const others = (await getEvents()).filter((other) => other.slug !== event.slug);
  const facts = [
    ['calendar', event.dateLabel],
    ['clock', event.timeLabel],
    ['map-pin', event.place],
  ].filter(([, text]) => text);

  return (
    <>
      <Section>
        <Style id="event-page" layer="page" css={css} />
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Events', href: '/events' },
            { label: event.title },
          ]}
        />
        <div className="split split--top">
          <Photo
            src={event.image}
            alt={`${event.title} poster`}
            ratio="1/1"
            contain
            background="var(--soft)"
            priority
          />
          <div className="stack">
            <h1 style={{ fontSize: 'clamp(34px, 4.6vw, 60px)' }}>{event.title}</h1>
            <p className="lead muted">{event.summary}</p>
            <ul className="event-facts">
              {facts.map(([icon, text]) => (
                <li key={icon}>
                  <Icon name={icon} />
                  {text}
                </li>
              ))}
            </ul>
            <EventAction event={event} />
          </div>
        </div>
        <div className="event-body">
          <RichText blocks={event.body} />
        </div>
      </Section>
      <Section background="var(--soft)">
        <SectionHead title="More events" linkLabel="All events" linkHref="/events" />
        <div className="grid-3">
          {others.slice(0, 3).map((other) => (
            <EventCard key={other.slug} event={other} />
          ))}
        </div>
      </Section>
    </>
  );
}
