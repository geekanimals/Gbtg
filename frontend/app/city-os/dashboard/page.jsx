import MapWithMissions from '@/components/city-os/MapWithMissions';
import MissionTiles from '@/components/city-os/MissionTiles';
import ScoreRing from '@/components/city-os/ScoreRing';
import AppTitle from '@/components/layout/AppTitle';
import MetricRow from '@/components/member/MetricRow';
import Panel from '@/components/ui/Panel';
import RowList from '@/components/ui/RowList';
import Style from '@/components/ui/Style';
import { problemById, problems } from '@/data/problems';
import { reportedFigures } from '@/lib/cityFigures';
import {
  getArticles,
  getCityStats,
  getEvents,
  getOrganisations,
  getPartnerGroups,
  getProblems,
  getProjects,
  getSettings,
} from '@/lib/content';
import { hasEnded } from '@/lib/events';

export const metadata = { title: 'City Dashboard' };

const css = `
.os-dash{display:grid;grid-template-columns:280px minmax(0,1fr);gap:24px}
@media(max-width:1180px){.os-dash{grid-template-columns:minmax(0,1fr)}}
`;

export default async function CityDashboardPage() {
  const [articles, events, organisations, withFigures, projects, settings, stats, partnerGroups] =
    await Promise.all([
      getArticles(),
      getEvents(),
      getOrganisations(),
      getProblems(),
      getProjects(),
      getSettings(),
      getCityStats(),
      getPartnerGroups(),
    ]);
  return (
    <>
      <Style id="os-dash" layer="page" css={css} />
      <AppTitle title="City Dashboard" text="Figures, places and missions across Gurugram." />
      <div className="os-dash">
        <Panel background="var(--deep)" color="#fff">
          <ScoreRing onDark score={settings.cityScore} note={settings.cityScoreNote || undefined} />
        </Panel>
        <Panel title="On the platform today">
          <MetricRow
            items={[
              { icon: 'flag', value: problems.length, label: 'city missions' },
              {
                icon: 'layers',
                value: projects.length,
                label: 'project proposals ready',
              },
              { icon: 'handshake', value: partnerGroups.length, label: 'kinds of partners' },
              {
                icon: 'building-2',
                value: organisations.length,
                label: 'organisations in the directory',
              },
              { icon: 'calendar', value: events.filter(hasEnded).length, label: 'events held' },
              { icon: 'newspaper', value: articles.length, label: 'articles published' },
              // Shown from the first member on
              ...(stats?.members
                ? [
                    { icon: 'users', value: stats.members, label: 'members' },
                    { icon: 'circle-check', value: stats.tasksDone, label: 'checked tasks' },
                    { icon: 'heart', value: stats.eventSeats, label: 'event seats taken' },
                  ]
                : []),
            ]}
          />
        </Panel>
      </div>
      <Panel title="City map">
        <MapWithMissions />
      </Panel>
      <Panel title="What the city is up against">
        <MetricRow items={reportedFigures(withFigures)} />
        <p className="muted" style={{ fontSize: 14 }}>
          Reported figures, not live data. Each problem page lists its sources.
        </p>
      </Panel>
      <Panel title="The ten missions" linkLabel="All missions" linkHref="/city-os/missions">
        <MissionTiles />
      </Panel>
      <Panel title="Recent activity" linkLabel="Events" linkHref="/events">
        <RowList
          rows={events.slice(0, 5).map((event) => ({
            icon: problemById[event.problem].icon,
            color: problemById[event.problem].color,
            title: event.title,
            text: `${event.dateLabel}, ${event.place}`,
            href: `/events/${event.slug}`,
          }))}
        />
      </Panel>
    </>
  );
}
