import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import Photo from '@/components/ui/Photo';
import Style from '@/components/ui/Style';
import { problemById } from '@/data/problems';

const css = `
.event-card{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;background:#fff;transition:border-color .18s}
.event-card:hover{border-color:var(--deep)}
.event-card__body{display:grid;gap:10px;align-content:start;padding:24px;flex:1}
.event-card__date{font-size:14px;font-weight:500;color:var(--event-color)}
.event-card__text{color:var(--mute)}
.event-card__place{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--mute)}
.event-card__place svg{flex:none}
`;

export default function EventCard({ event }) {
  return (
    <Link
      className="event-card"
      href={`/events/${event.slug}`}
      style={{ '--event-color': problemById[event.problem].color }}
    >
      <Style id="event-card" css={css} />
      <Photo
        src={event.image}
        ratio="1/1"
        contain
        background="var(--soft)"
        squareCorners
        sizes="(max-width: 760px) 100vw, 460px"
      />
      <div className="event-card__body">
        <p className="event-card__date">{event.dateLabel}</p>
        <h3>{event.title}</h3>
        <p className="event-card__text">{event.summary}</p>
        <p className="event-card__place">
          <Icon name="map-pin" size={16} />
          {event.place}
        </p>
      </div>
    </Link>
  );
}
