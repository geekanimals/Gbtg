import RequestForm from '@/components/forms/RequestForm';
import MediaGallery from '@/components/media/MediaGallery';
import LatestIssues from '@/components/news/LatestIssues';
import PageTitle from '@/components/sections/PageTitle';
import SongSection from '@/components/sections/SongSection';
import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import { pressForm } from '@/data/guideForms';
import { getMedia, getPageHead, getSite } from '@/lib/content';

export const metadata = {
  title: 'Media Library',
  description: 'Campaign pictures, event posters, press cuttings and the GBTG magazine.',
};

export default async function MediaPage() {
  const head = await getPageHead('media');
  const [media, site] = await Promise.all([getMedia(), getSite()]);
  return (
    <>
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Media Library' }]}
        title={head.title}
        text={head.text}
      />
      <Section flush>
        <MediaGallery media={media} />
      </Section>
      <SongSection />
      <Section background="var(--mint)" id="newsletter">
        <LatestIssues />
      </Section>
      <Section>
        <div className="split">
          <div className="stack">
            <h2>The GBTG magazine</h2>
            <p className="muted">Partners, people and projects in one issue.</p>
            <div className="actions">
              <Button href={site.magazine} icon="book-open">
                Read the magazine
              </Button>
              <Button href="/newsletters#print" variant="line">
                Ask for a printed copy
              </Button>
            </div>
          </div>
          <Photo src={site.magazineImage} ratio="4/3" />
        </div>
      </Section>
      <Section background="var(--soft)" id="press">
        <div className="split split--top">
          <div className="stack">
            <h2>For reporters and media houses</h2>
            <p className="muted">
              Stories, pictures and people to talk to. Tell us what you are working on, or become a
              media partner.
            </p>
            <Button href="/partners/media" variant="line">
              Media partnerships
            </Button>
          </div>
          <div className="form-panel">
            <RequestForm subject="Media request" {...pressForm} />
          </div>
        </div>
      </Section>
    </>
  );
}
