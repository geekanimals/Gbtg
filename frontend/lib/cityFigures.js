import { problemById } from '@/data/problems';

// Figures reported on the problem pages, in the shape the City OS tiles need.
const pick = (id, index, icon) => ({
  icon,
  color: problemById[id].color,
  value: problemById[id].stats[index].value,
  label: problemById[id].stats[index].label,
});

export const reportedFigures = [
  pick('water', 0, 'droplets'),
  pick('air', 0, 'wind'),
  pick('cyber', 0, 'shield-check'),
  pick('clean', 0, 'recycle'),
  pick('women', 1, 'person-standing'),
  pick('green', 0, 'trees'),
  pick('united', 1, 'users'),
  pick('roads', 0, 'car'),
];
