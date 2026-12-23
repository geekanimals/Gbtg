import MediaGallery from '@/components/media/MediaGallery';
import PageTitle from '@/components/sections/PageTitle';
import SongSection from '@/components/sections/SongSection';
import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import { magazine } from '@/data/site';

export const metadata = {
  title: 'Media Library',
  description: 'Campaign pictures, event posters, press cuttings and the GBTG magazine.',
};

export default function MediaPage() {
  return (
    <>
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Media Library' }]}
        title="Media library"
        text="Campaign pictures, event posters and press cuttings."
      />
      <Section flush>
        <MediaGallery />
      </Section>
      <SongSection />
      <Section>
        <div className="split">
          <div className="stack">
            <h2>The GBTG magazine</h2>
            <p className="muted">Partners, people and projects in one issue.</p>
            <Button href={magazine} icon="book-open">
              Read the magazine
            </Button>
          </div>
          <Photo src="/images/site/magazine.jpg" ratio="4/3" />
        </div>
      </Section>
    </>
  );
}
