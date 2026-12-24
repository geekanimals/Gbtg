import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import RichText from '@/components/ui/RichText';
import Section from '@/components/ui/Section';
import Style from '@/components/ui/Style';
import Tag from '@/components/ui/Tag';
import { getOrganisations } from '@/lib/content';
import { typeLabel } from '@/lib/organisations';

const css = `
.organisation{display:grid;grid-template-columns:300px minmax(0,1fr);gap:clamp(28px,6vw,80px);align-items:start}
.organisation__side{position:sticky;top:120px;display:grid;gap:18px;justify-items:start}
.organisation__side .photo{width:100%;border:1px solid var(--line);padding:24px}
.organisation__side .photo img{padding:24px}
.organisation__main{display:grid;gap:26px;max-width:800px}
.organisation__main h1{font-size:clamp(32px,4vw,52px)}
.organisation__note{padding-top:20px;border-top:1px solid var(--line);font-size:15px;color:var(--mute)}
@media(max-width:860px){.organisation{grid-template-columns:minmax(0,1fr)}.organisation__side{position:static}.organisation__side .photo{max-width:260px}}
`;

const findOrganisation = async (params) => {
  const { slug } = await params;
  return (await getOrganisations()).find((organisation) => organisation.slug === slug);
};

export async function generateStaticParams() {
  return (await getOrganisations()).map((organisation) => ({ slug: organisation.slug }));
}

export async function generateMetadata({ params }) {
  const organisation = await findOrganisation(params);
  return organisation
    ? { title: organisation.name, description: organisation.summary.slice(0, 160) }
    : {};
}

export default async function OrganisationPage({ params }) {
  const organisation = await findOrganisation(params);
  if (!organisation) notFound();

  return (
    <Section>
      <Style id="organisation-page" layer="page" css={css} />
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'City Directory', href: '/directory' },
          { label: organisation.name },
        ]}
      />
      <div className="organisation">
        <div className="organisation__side">
          <Photo
            src={organisation.logo}
            alt={`${organisation.name} logo`}
            ratio="1/1"
            contain
            sizes="300px"
          />
          <Tag>{typeLabel(organisation.category)}</Tag>
          <Button href="/get-involved#write" variant="line">
            Ask us for an introduction
          </Button>
        </div>
        <div className="organisation__main">
          <h1>{organisation.name}</h1>
          <RichText blocks={organisation.body} />
          <p className="organisation__note">
            This profile was written for our earlier website in 2025. It is not an endorsement by
            the organisation. If something here is wrong, please tell us and we will correct it.
          </p>
        </div>
      </div>
    </Section>
  );
}
