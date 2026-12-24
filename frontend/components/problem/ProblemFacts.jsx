import Icon from '@/components/ui/Icon';
import RichText from '@/components/ui/RichText';
import Stat from '@/components/ui/Stat';
import Style from '@/components/ui/Style';
import TickList from '@/components/ui/TickList';

const css = `
.problem-facts{display:grid;gap:clamp(32px,3.6vw,48px)}
.problem-facts__side{display:grid;gap:26px}
.problem-facts h3{font-size:17px;margin-bottom:14px;letter-spacing:0}
.problem-facts__places{display:flex;flex-wrap:wrap;gap:10px}
.problem-facts__places li{display:flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;background:var(--soft);font-size:14px;font-weight:500}
.problem-facts__places svg{color:var(--fact-color)}
.problem-facts__more{border-block:1px solid var(--line)}
.problem-facts__more>summary{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 0;font-size:18px;font-weight:600;cursor:pointer;list-style:none}
.problem-facts__more>summary::-webkit-details-marker{display:none}
.problem-facts__more>summary svg{flex:none;color:var(--fact-color);transition:transform .18s}
.problem-facts__more[open]>summary svg{transform:rotate(180deg)}
.problem-facts__more>div{display:grid;gap:36px;max-width:820px;padding-bottom:32px}
.problem-facts__sources{display:grid;gap:8px;font-size:15px}
.problem-facts__sources a{color:var(--green-strong);text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}
`;

const newspapers = {
  'timesofindia.indiatimes.com': 'The Times of India',
  'economictimes.indiatimes.com': 'The Economic Times',
  'www.hindustantimes.com': 'Hindustan Times',
  'www.tribuneindia.com': 'The Tribune',
};

// "https://www.wired.com/story/cyber-ambassadors-india" -> "wired.com: cyber ambassadors india"
function sourceName(address) {
  const url = new URL(address);
  const name = newspapers[url.hostname] || url.hostname.replace('www.', '');
  const words = decodeURIComponent(url.pathname)
    .split('/')
    .filter((part) => part.includes('-') || part.includes('_'))
    .sort((a, b) => b.length - a.length)[0]
    ?.replace(/[-_]+/g, ' ')
    .replace(/\s*\d{6,}.*$|\.html?$|\.cms$/, '');
  return words ? `${name}: ${words}` : name;
}

// The problem, where and why it happens, figures, then the full note with its sources.
export default function ProblemFacts({ problem }) {
  return (
    <div className="problem-facts" style={{ '--fact-color': problem.color }}>
      <Style id="problem-facts" css={css} />
      <div className="split split--top">
        <div className="stack">
          <h2>The problem</h2>
          <p className="lead">{problem.problem}</p>
        </div>
        <div className="problem-facts__side">
          <div>
            <h3>{problem.isNew ? 'Where to look first' : 'Where it is worst'}</h3>
            <ul className="problem-facts__places">
              {problem.places.map((place) => (
                <li key={place}>
                  <Icon name="map-pin" size={16} />
                  {place}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Why it happens</h3>
            <TickList items={problem.causes} color={problem.color} />
          </div>
        </div>
      </div>

      {problem.stats.length > 1 ? (
        <div className="grid-4">
          {problem.stats.map((stat) => (
            <Stat key={stat.label} {...stat} color={problem.color} labelColor="var(--ink)" card />
          ))}
        </div>
      ) : (
        <p className="muted">
          We are still collecting checked figures for this problem. If you have a reliable source,
          please share it with us.
        </p>
      )}

      {problem.detail.length > 0 && (
        <details className="problem-facts__more">
          <summary>
            Read the full note and its sources
            <Icon name="chevron-down" size={22} />
          </summary>
          <div>
            <RichText blocks={problem.detail} headingLevel={3} />
            {problem.sources.length > 0 && (
              <div>
                <h3>Sources</h3>
                <ul className="problem-facts__sources">
                  {problem.sources.map((source) => (
                    <li key={source}>
                      <a href={source} target="_blank" rel="noopener noreferrer">
                        {sourceName(source)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </details>
      )}
    </div>
  );
}
