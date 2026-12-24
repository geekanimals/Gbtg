// Figures reported on the problem pages, in the shape the City OS tiles need.
const picks = [
  ['water', 0, 'droplets'],
  ['air', 0, 'wind'],
  ['cyber', 0, 'shield-check'],
  ['clean', 0, 'recycle'],
  ['women', 1, 'person-standing'],
  ['green', 0, 'trees'],
  ['united', 1, 'users'],
  ['roads', 0, 'car'],
];

export function reportedFigures(problems) {
  return picks
    .map(([id, index, icon]) => {
      const { color, stats } = problems.find((problem) => problem.id === id);
      return stats[index] && { icon, color, value: stats[index].value, label: stats[index].label };
    })
    .filter(Boolean);
}
