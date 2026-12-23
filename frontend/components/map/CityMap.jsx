import Style from '@/components/ui/Style';
import { districtPath, mapSize, places, roads } from '@/data/map';

const css = `
.city-map{border-radius:var(--radius);background:var(--mint);padding:clamp(12px,2vw,28px)}
.city-map svg{width:100%;height:auto;max-height:560px;overflow:visible}
.city-map text{font-family:inherit;font-weight:500;fill:var(--ink);paint-order:stroke;stroke:var(--mint);stroke-width:8px;stroke-linejoin:round}
@media(max-width:640px){.city-map text{font-size:36px}}
.city-map__key{display:flex;flex-wrap:wrap;gap:8px 20px;margin-top:14px;font-size:14px;color:var(--mute)}
.city-map__key li{display:flex;align-items:center;gap:8px}
.city-map__key i{flex:none;width:11px;height:11px;border-radius:50%;background:var(--dot)}
`;

// Labels sit left or right of their point so that they do not cover each other.
const labelSide = {
  'Palam Vihar': 'left',
  'IFFCO Chowk': 'right',
  'Cyber City': 'right',
  'Sector 45': 'right',
  'Sohna Road': 'left',
  Badshahpur: 'right',
};

// points: [{ name, color, labels }] where name is a place in data/map.js.
// legend: [{ label, color }]
export default function CityMap({ points = [], legend = [] }) {
  const shown = points.filter((point) => places[point.name]);
  return (
    <figure className="city-map">
      <Style id="city-map" css={css} />
      <svg
        viewBox={`-10 -20 ${mapSize.width + 20} ${mapSize.height + 40}`}
        role="img"
        aria-label={`Map of Gurugram district showing ${shown.map((p) => p.name).join(', ')}`}
      >
        <path
          d={districtPath}
          fill="#dcefe3"
          stroke="var(--green)"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {roads.map((road, index) => (
          <path
            key={road}
            d={road}
            fill="none"
            stroke={index ? '#a9c9b6' : '#6fa586'}
            strokeWidth={index ? 3 : 5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
        {shown.map((point) => {
          const [x, y] = places[point.name];
          const isLeft = labelSide[point.name] === 'left';
          return (
            <g key={point.name}>
              <circle cx={x} cy={y} r="17" fill={point.color || 'var(--green)'} opacity=".28" />
              <circle cx={x} cy={y} r="9" fill={point.color || 'var(--green)'} />
              <text
                x={isLeft ? x - 24 : x + 24}
                y={y + 8}
                fontSize="23"
                textAnchor={isLeft ? 'end' : 'start'}
              >
                {point.name}
              </text>
            </g>
          );
        })}
      </svg>
      {legend.length > 0 && (
        <ul className="city-map__key">
          {legend.map((item) => (
            <li key={item.label}>
              <i style={{ '--dot': item.color }} />
              {item.label}
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}
