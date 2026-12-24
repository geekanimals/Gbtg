import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import { getSite } from '@/lib/content';

export default async function SongSection() {
  const site = await getSite();
  return (
    <Section background="var(--skin)">
      <div className="split">
        <Photo src={site.songImage} ratio="3/2" />
        <div className="stack">
          <h2>{site.songTitle}</h2>
          <p>{site.songText}</p>
          <div className="actions">
            <Button href={site.songVideo} icon="play">
              Watch the video
            </Button>
            {site.songSpotify && (
              <Button href={site.songSpotify} variant="line">
                Spotify
              </Button>
            )}
            {site.songAppleMusic && (
              <Button href={site.songAppleMusic} variant="line">
                Apple Music
              </Button>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
