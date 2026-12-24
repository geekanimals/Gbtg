import GuidePage, { guideMetadata } from '@/components/guides/GuidePage';
import Card from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import { getGurus } from '@/lib/content';

export const generateMetadata = guideMetadata('gurus');

export default async function GurusPage() {
  const gurus = await getGurus();
  return (
    <GuidePage slug="gurus">
      <Section>
        <SectionHead title="The gurus" />
        {gurus.length > 0 ? (
          <div className="grid-3">
            {gurus.map((guru) => (
              <Card key={guru.slug}>
                {guru.photo && <Photo src={guru.photo} alt={guru.name} ratio="1/1" />}
                <h3>{guru.name}</h3>
                <p>
                  <b>{guru.role}</b>
                </p>
                <p>{guru.text}</p>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            icon="star"
            title="The first names are still to come"
            text="We ask everyone before we show them here."
          />
        )}
      </Section>
    </GuidePage>
  );
}
