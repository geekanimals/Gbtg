import Link from 'next/link';
import ScoreRing from '@/components/city-os/ScoreRing';
import AppTitle from '@/components/layout/AppTitle';
import CityMap from '@/components/map/CityMap';
import MetricRow from '@/components/member/MetricRow';
import Button from '@/components/ui/Button';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import Style from '@/components/ui/Style';
import { problemById, problems } from '@/data/problems';
import { categoryName } from '@/lib/categories';
import { reportedFigures } from '@/lib/cityFigures';
import { getArticles, getProblems, getSettings } from '@/lib/content';

const css = `
.os-home{display:grid;grid-template-columns:minmax(0,1fr) 336px;gap:24px;align-items:start}
.os-home__side{display:grid;gap:20px}
.os-home__title{font-size:clamp(23px,2.5vw,34px);font-weight:600;line-height:1.22;letter-spacing:-.02em}
.os-lead{display:grid;gap:14px;justify-items:start;padding:clamp(24px,2.6vw,34px);border-radius:var(--radius);background:var(--water);color:#fff}
.os-note{font-size:14px;color:var(--mute)}
@media(max-width:1180px){.os-home{grid-template-columns:minmax(0,1fr)}}
`;

export default async function CityOsHomePage() {
  const [articles, settings, withFigures] = await Promise.all([
    getArticles(),
    getSettings(),
    getProblems(),
  ]);
  const water = problemById.water;
  return (
    <>
      <Style id="os-home" layer="page" css={css} />
      <AppTitle
        title="City OS"
        text="One place for the city’s ten missions: who is working on what, and what changed."
      />
      <div className="os-home">
        <Panel>
          <p className="os-home__title">One city. Ten missions. One place to act.</p>
          <CityMap
            points={water.mapPlaces.map((name) => ({ name, color: 'var(--water)' }))}
            legend={[{ label: 'Places that flood most often', color: 'var(--water)' }]}
          />
        </Panel>
        <div className="os-home__side">
          <Panel background="var(--deep)" color="#fff">
            <ScoreRing
              onDark
              score={settings.cityScore}
              note={settings.cityScoreNote || undefined}
            />
          </Panel>
          <Panel title="Do something today" background="var(--yellow)">
            <Button href="/get-involved" variant="dark" full>
              Volunteer
            </Button>
            <Button href="/tasks/photograph-a-flooded-street" variant="white" icon="camera" full>
              Report a flooded street
            </Button>
            <Button href="/city-os/marketplace" variant="white" full>
              See the projects
            </Button>
          </Panel>
        </div>
      </div>

      <Panel title="City figures" linkLabel="Open dashboard" linkHref="/city-os/dashboard">
        <MetricRow items={reportedFigures(withFigures).slice(0, 4)} />
        <p className="os-note">
          Reported figures from our problem pages, not live data. Live readings will be added as
          departments and sensors are connected.
        </p>
      </Panel>

      <div className="grid-2">
        <div className="os-lead">
          <h2>{water.name}</h2>
          <p>{water.vision}</p>
          <Button href={`/city-os/missions/${water.slug}`} variant="yellow">
            Open this mission
          </Button>
        </div>
        <Panel title="From the journal" linkLabel="All" linkHref="/city-os/journal">
          <RowList
            rows={articles.slice(0, 3).map((article) => ({
              icon: 'book-open',
              title: article.title,
              text: categoryName(article.category),
              href: `/news/${article.slug}`,
            }))}
          />
        </Panel>
      </div>
      <p className="os-note">
        All {problems.length} missions are listed under{' '}
        <Link href="/city-os/missions">Missions</Link>.
      </p>
    </>
  );
}
