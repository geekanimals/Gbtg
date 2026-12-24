import GuidePage, { guideMetadata } from '@/components/guides/GuidePage';
import BadgeRow from '@/components/member/BadgeRow';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import { getSettings } from '@/lib/content';

export const generateMetadata = guideMetadata('volunteer');

export default async function VolunteerPage() {
  const settings = await getSettings();
  return (
    <GuidePage slug="volunteer">
      <Section>
        <SectionHead
          title="Ranks for volunteers"
          note={`Everyone starts as ${settings.firstLevel}. Checked work lifts you up.`}
          linkLabel="Leaderboard"
          linkHref="/leaderboard"
        />
        <BadgeRow settings={settings} />
      </Section>
    </GuidePage>
  );
}
