import Link from 'next/link';
import JoinBand from '@/components/sections/JoinBand';
import PageTitle from '@/components/sections/PageTitle';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Photo from '@/components/ui/Photo';
import Section from '@/components/ui/Section';
import Style from '@/components/ui/Style';
import { problems } from '@/data/problems';

export const metadata = {
  title: 'Problems & Solutions',
  description: 'Ten city problems, what is being done about each one and how you can help.',
};

const css = `
.problem-list{display:grid;gap:28px}
.problem-list a{display:grid;grid-template-columns:1fr 1fr;border-radius:24px;overflow:hidden;background:var(--row);color:#fff}
.problem-list__text{display:flex;flex-direction:column;justify-content:center;gap:18px;min-height:360px;padding:clamp(26px,4vw,48px)}
.problem-list__more{display:flex;align-items:center;gap:8px;font-weight:500}
.problem-list a:hover .problem-list__more{text-decoration:underline;text-underline-offset:4px}
.problem-list a:nth-child(even) .problem-list__text{order:2}
@media(max-width:860px){.problem-list a{grid-template-columns:1fr}.problem-list a>.photo{order:-1;min-height:0;height:220px}.problem-list__text{min-height:0}}
`;

export default function ProblemsPage() {
  return (
    <>
      <PageTitle
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Problems & Solutions' }]}
        title="Ten problems. One city working on them."
        text="Pick the one you care about. Each page shows what is wrong, what is being done and how to help."
      />
      <Section flush>
        <Style id="problem-list" layer="page" css={css} />
        <div className="problem-list">
          {problems.map((problem) => (
            <Link
              key={problem.id}
              href={`/problems/${problem.slug}`}
              style={{ '--row': problem.color }}
            >
              <div className="problem-list__text">
                <Icon name={problem.icon} size={40} />
                <h2>{problem.name}</h2>
                <p className="lead">{problem.tagline}</p>
                <span className="problem-list__more">
                  See the plan <Icon name="arrow-right" size={18} />
                </span>
              </div>
              <Photo
                src={problem.image}
                fill
                squareCorners
                sizes="(max-width: 860px) 100vw, 600px"
              />
            </Link>
          ))}
        </div>
      </Section>
      <JoinBand
        title="See a problem that is not here?"
        text="Tell us what is wrong and where. If enough people raise it, it goes to the city table."
      >
        <Button href="/get-involved" variant="yellow">
          Suggest a problem
        </Button>
      </JoinBand>
    </>
  );
}
