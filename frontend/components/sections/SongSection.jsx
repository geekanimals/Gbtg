import Button from '@/components/ui/Button';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import { song } from '@/data/site';

export default function SongSection() {
  return (
    <Section background="var(--skin)">
      <div className="split">
        <Photo src="/images/site/city-skyline.jpg" ratio="3/2" />
        <div className="stack">
          <h2>The Gurugram Song</h2>
          <p>
            An original song about the city, its people and the way we move together. Play it, share
            it, sing along.
          </p>
          <div className="actions">
            <Button href={song.video} icon="play">
              Watch the video
            </Button>
            <Button href={song.spotify} variant="line">
              Spotify
            </Button>
            <Button href={song.appleMusic} variant="line">
              Apple Music
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
