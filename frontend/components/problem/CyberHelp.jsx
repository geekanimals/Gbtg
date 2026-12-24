import CallBand from '@/components/sections/CallBand';
import ScamCard from '@/components/scams/ScamCard';
import JoinButton from '@/components/member/JoinButton';
import Card from '@/components/ui/Card';
import IconBadge from '@/components/ui/IconBadge';
import Section from '@/components/ui/Section';
import SectionHead from '@/components/ui/SectionHead';
import { problemById } from '@/data/problems';
import { getScams } from '@/lib/content';

const shown = ['atm-card-skimming', 'sim-swap', 'vishing-call-fraud'];

const courses = [
  { title: 'Cyber Champ', text: 'For school and college students' },
  { title: 'Cyber Marshal', text: 'For senior citizens and RWA volunteers' },
];

// Only on the Cyber Safe page: scam library, the 1930 number and the two volunteer roles.
export default async function CyberHelp({ color }) {
  const scams = await getScams();
  return (
    <Section background="var(--soft)">
      <SectionHead
        title="Know the scam before it finds you"
        note={`${scams.length} common scams, each explained in two lines.`}
        linkLabel="Open the scam library"
        linkHref="/scams"
      />
      <div className="grid-3">
        {scams
          .filter((scam) => shown.includes(scam.slug))
          .map((scam) => (
            <ScamCard key={scam.slug} scam={scam} />
          ))}
      </div>
      <CallBand color={color}>
        Lost money to a scam? Call <a href="tel:1930">1930</a> at once or report at{' '}
        <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer">
          cybercrime.gov.in
        </a>
      </CallBand>
      <div className="grid-2">
        {courses.map((course) => (
          <Card key={course.title}>
            <IconBadge name="medal" size={56} background="var(--yellow)" color="var(--ink)" />
            <h3>Become a {course.title}</h3>
            <p>{course.text}</p>
            <div className="card__end">
              <JoinButton
                href="/signup?problem=cyber"
                memberHref={`/groups/${problemById.cyber.slug}`}
                memberLabel="Open the group"
                variant="line"
              >
                Put my name down
              </JoinButton>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
