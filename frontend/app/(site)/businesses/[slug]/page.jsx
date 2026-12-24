import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Icon from '@/components/ui/Icon';
import Photo from '@/components/ui/Photo';
import RichText from '@/components/ui/RichText';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import { problemById } from '@/data/problems';
import { getBusinesses, getEvents } from '@/lib/content';

const css = `
.business{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:clamp(32px,5vw,72px);align-items:start}
.business>div{display:grid;gap:26px}
.business h1{font-size:clamp(32px,4.4vw,56px)}
.business__tags{display:flex;flex-wrap:wrap;gap:8px}
.business__facts{display:grid;gap:14px}
.business__facts li{display:flex;gap:12px;overflow-wrap:anywhere}
.business__facts svg{flex:none;margin-top:2px;color:var(--green)}
@media(max-width:960px){.business{grid-template-columns:minmax(0,1fr)}}
`;

const findBusiness = async (params) => {
  const { slug } = await params;
  return (await getBusinesses()).find((business) => business.slug === slug);
};

export async function generateStaticParams() {
  return (await getBusinesses()).map((business) => ({ slug: business.slug }));
}

export async function generateMetadata({ params }) {
  const business = await findBusiness(params);
  return business
    ? { title: `${business.name}, ${business.area}`, description: business.summary.slice(0, 160) }
    : {};
}

export default async function BusinessPage({ params }) {
  const business = await findBusiness(params);
  if (!business) notFound();
  const events = (await getEvents()).filter(
    (event) => business.events.includes(event.slug) && new Date(event.endsAt) > new Date(),
  );
  const facts = [
    ['map-pin', business.address],
    ['clock', business.hours],
    ['phone', business.phone],
  ].filter(([, text]) => text);

  return (
    <>
      <Section>
        <Style id="business-page" layer="page" css={css} />
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Local businesses', href: '/businesses' },
            { label: business.name },
          ]}
        />
        <Photo src={business.photo} ratio="21/9" sizes="1400px" priority />
        <div className="business">
          <div>
            <div className="business__tags">
              <Tag>{business.kind}</Tag>
              {business.supports && (
                <Tag color={problemById[business.supports].color}>
                  Supports: {problemById[business.supports].name}
                </Tag>
              )}
              {business.promoted && <Tag color="var(--mute)">Promoted</Tag>}
            </div>
            <h1>{business.name}</h1>
            <p className="lead muted">{business.summary}</p>
            {business.body.length > 0 && <RichText blocks={business.body} />}
          </div>
          <div>
            {business.offer && (
              <Card background="var(--mint)">
                <h2 style={{ fontSize: 20 }}>For members</h2>
                <p>
                  <b>{business.offer}</b>
                </p>
                <p>Show the member card in your dashboard.</p>
                <Button href="/dashboard" small>
                  Open my card
                </Button>
              </Card>
            )}
            <Card>
              <ul className="business__facts">
                {facts.map(([icon, text]) => (
                  <li key={icon}>
                    <Icon name={icon} />
                    {text}
                  </li>
                ))}
              </ul>
              {business.booking && (
                <Button href={business.booking} full>
                  Book a table or a visit
                </Button>
              )}
              {business.menu && (
                <Button href={business.menu} variant="line" full>
                  Menu or price list
                </Button>
              )}
              {business.website && (
                <Button href={business.website} variant="line" full>
                  Website
                </Button>
              )}
            </Card>
          </div>
        </div>
      </Section>
      {business.pictures.length > 0 && (
        <Section flush>
          <div className="grid-3">
            {business.pictures.map((picture) => (
              <Photo key={picture.image} src={picture.image} alt={picture.title} ratio="4/3" />
            ))}
          </div>
        </Section>
      )}
      {events.length > 0 && (
        <Section background="var(--soft)">
          <SectionHead title="Events here" />
          <div className="actions">
            {events.map((event) => (
              <Button key={event.slug} href={`/events/${event.slug}`} variant="line">
                {event.title}, {event.dateLabel}
              </Button>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
