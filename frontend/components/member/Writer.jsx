import Style from '@/components/ui/Style';

const css = `
.writer{min-width:0}
.writer b{font-weight:600}
.writer span{color:var(--green-strong);font-weight:500}
.writer small{display:block;font-size:14px;color:var(--mute);overflow-wrap:anywhere}
`;

// Who wrote something: "Asha V., Clean Lanes Trust" and a small line with the level and the date.
export default function Writer({ name, organisation, details }) {
  return (
    <div className="writer">
      <Style id="writer" css={css} />
      <b>{name}</b>
      {organisation && <span> from {organisation}</span>}
      <small>{details.filter(Boolean).join(', ')}</small>
    </div>
  );
}
