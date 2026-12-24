import Style from '@/components/ui/Style';

const css = `
.score-ring{display:grid;justify-items:center;gap:14px;text-align:center}
.score-ring__title{font-size:18px;font-weight:600}
.score-ring__dial{position:relative;width:150px;height:150px}
.score-ring__dial svg{transform:rotate(-90deg)}
.score-ring__dial b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:26px;font-weight:600;line-height:1.3}
.score-ring__dial--scored b{font-size:42px}
.score-ring__note{font-size:14px;line-height:1.5;opacity:.86}
`;

const length = 2 * Math.PI * 66;

// score: a number up to max, or null while there is no score yet.
export default function ScoreRing({
  title = 'City Score',
  score = null,
  max = 100,
  note = 'The first score comes when missions report checked results.',
  onDark = false,
}) {
  const hasScore = score !== null;
  return (
    <div className="score-ring">
      <Style id="score-ring" css={css} />
      <p className="score-ring__title">{title}</p>
      <div className={`score-ring__dial${hasScore ? ' score-ring__dial--scored' : ''}`}>
        <svg viewBox="0 0 150 150" aria-hidden="true">
          <circle
            cx="75"
            cy="75"
            r="66"
            fill="none"
            strokeWidth="12"
            stroke={onDark ? 'rgba(255,255,255,.18)' : 'var(--mint)'}
          />
          {hasScore && (
            <circle
              cx="75"
              cy="75"
              r="66"
              fill="none"
              strokeWidth="12"
              strokeLinecap="round"
              stroke={onDark ? 'var(--yellow)' : 'var(--green)'}
              strokeDasharray={`${length * Math.min(1, score / max)} ${length}`}
            />
          )}
        </svg>
        <b>{hasScore ? score : 'Not scored yet'}</b>
      </div>
      <p className="score-ring__note">{note}</p>
    </div>
  );
}
