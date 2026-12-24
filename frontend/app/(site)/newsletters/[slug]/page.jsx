import Image from 'next/image';
import { notFound } from 'next/navigation';
import NewsletterForm from '@/components/forms/NewsletterForm';
import ShareLinks from '@/components/news/ShareLinks';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import Style from '@/components/ui/Style';
import TextLink from '@/components/ui/TextLink';
import { issueParts } from '@/data/newsletter';
import { site } from '@/data/site';
import { getNewsletters } from '@/lib/content';
import { toDate } from '@/lib/format';

const css = `
.issue{display:grid;gap:clamp(32px,4vw,48px);width:100%;max-width:820px;margin-inline:auto}
.issue h1{font-size:clamp(32px,4.4vw,56px)}
.issue__head{display:grid;gap:16px}
.issue__intro{font-size:clamp(18px,1.7vw,21px);white-space:pre-line}
.issue__part{display:grid;gap:22px;padding-top:28px;border-top:1px solid var(--line)}
.issue__part h2{font-size:clamp(23px,2.2vw,30px);color:var(--green-strong)}
.issue__part article{display:grid;gap:8px}
.issue__part p{white-space:pre-line;overflow-wrap:anywhere}
.issue__sponsor{display:flex;flex-wrap:wrap;align-items:center;gap:20px 28px;padding:24px 28px;border:1px solid var(--line);border-radius:var(--radius)}
.issue__sponsor img{width:120px;height:72px;object-fit:contain}
.issue__sponsor div{flex:1 1 220px;display:grid;gap:6px}
.issue__sponsor small{color:var(--mute);font-size:14px}
`;

const findIssue = async (params) => {
  const { slug } = await params;
  return (await getNewsletters()).find((issue) => issue.slug === slug);
};

export async function generateStaticParams() {
  return (await getNewsletters()).map((issue) => ({ slug: issue.slug }));
}

export async function generateMetadata({ params }) {
  const issue = await findIssue(params);
  return issue ? { title: issue.title, description: issue.intro.slice(0, 157) } : {};
}

export default async function NewsletterPage({ params }) {
  const issue = await findIssue(params);
  if (!issue) notFound();
  return (
    <>
      <Section>
        <Style id="issue" layer="page" css={css} />
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'The Gurugram Monthly', href: '/newsletters' },
            { label: issue.title },
          ]}
        />
        <div className="issue">
          <div className="issue__head">
            <p className="muted">{toDate(issue.date)}</p>
            <h1>{issue.title}</h1>
            <p className="issue__intro">{issue.intro}</p>
          </div>
          {issue.image && <Photo src={issue.image} ratio="16/9" sizes="820px" priority />}
          {issueParts
            .filter((part) => issue[part.name]?.length > 0)
            .map((part) => (
              <section className="issue__part" key={part.name}>
                <h2>{part.title}</h2>
                {issue[part.name].map((item) => (
                  <article key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    {item.href && <TextLink href={item.href}>Read more</TextLink>}
                  </article>
                ))}
              </section>
            ))}
          {issue.sponsorName && (
            <aside className="issue__sponsor">
              {issue.sponsorLogo && (
                <Image src={issue.sponsorLogo} alt="" width={120} height={72} />
              )}
              <div>
                <small>Supported by</small>
                <b>{issue.sponsorName}</b>
                {issue.sponsorText && <p>{issue.sponsorText}</p>}
                {issue.sponsorLink && (
                  <TextLink href={issue.sponsorLink}>Visit their website</TextLink>
                )}
              </div>
            </aside>
          )}
          <ShareLinks title={issue.title} url={`${site.url}/newsletters/${issue.slug}`} />
        </div>
      </Section>
      <Section background="var(--mint)" tight>
        <NewsletterForm title="Get the next issue by email" line />
      </Section>
    </>
  );
}
