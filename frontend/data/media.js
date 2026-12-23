// Pictures shown in the media library. `kind` is the filter.

const campaign = (file, title) => ({ src: `/images/${file}.jpg`, title, kind: 'Campaigns' });
const poster = (file, title) => ({
  src: `/images/events/${file}.jpg`,
  title,
  kind: 'Event posters',
});

export const media = [
  campaign('site/hero-saplings', 'Green Gurugram'),
  campaign('problems/education-hero', 'Clean Gurugram, schools'),
  campaign('problems/clean-hero', 'Clean Gurugram'),
  campaign('problems/women-hero', 'Women Safe Gurugram'),
  campaign('problems/cyber-hero', 'Cyber Safe Gurugram'),
  campaign('problems/green-hero', 'Green Gurugram'),
  campaign('site/pond', 'Water Logging Free Gurugram'),
  campaign('problems/air-1', 'Air Pollution Free Gurugram'),
  campaign('problems/united-hero', 'United Gurugram'),
  poster('together-for-gurugram', 'Together for Gurugram'),
  poster('cyber-walkathon', '1930 Cyber Walkathon'),
  poster('drum-circle', '1930 Drum Circle'),
  ...[1, 2, 3, 4].map((n) => ({
    src: `/images/press/press-${n}.jpg`,
    title: `Newspaper clipping ${n}`,
    kind: 'Press',
  })),
];
