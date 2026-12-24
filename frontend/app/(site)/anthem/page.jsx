import GuidePage, { guideMetadata } from '@/components/guides/GuidePage';
import SongSection from '@/components/sections/SongSection';
import Button from '@/components/ui/Button';
import { getSite } from '@/lib/content';

export const generateMetadata = guideMetadata('anthem');

export default async function AnthemPage() {
  const site = await getSite();
  return (
    <GuidePage
      slug="anthem"
      action={
        <Button href={site.songVideo} variant="yellow" icon="play">
          Watch the video
        </Button>
      }
    >
      <SongSection />
    </GuidePage>
  );
}
