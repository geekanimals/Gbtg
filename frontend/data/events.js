// Events published on the old website. Add new events here (or load them from the
// backend later); an event counts as upcoming while its `endsAt` is in the future.

export const events = [
  {
    slug: 'together-for-gurugram',
    title: 'Together for Gurugram',
    problem: 'united',
    dateLabel: '22 August 2025',
    timeLabel: '4:30 pm to 7:00 pm',
    endsAt: '2025-08-22T19:00:00+05:30',
    place: 'Gurugram, Haryana',
    image: '/images/events/together-for-gurugram.jpg',
    summary: 'One city. One future. An evening to fund answers to seven city problems.',
    body: [
      { type: 'h', text: 'What is it?' },
      {
        type: 'p',
        text: 'A first-of-its-kind civic fundraiser uniting citizens, corporates, creators, NGOs, and the government to co-fund and co-solve 7 urgent civic problems in Gurugram.',
      },
      {
        type: 'p',
        text: 'The event is designed to showcase solutions that are targeted, transparent, and trackable, empowering every resident to contribute directly to the revival of their city.',
      },
      { type: 'h', text: 'Why this event?' },
      {
        type: 'p',
        text: 'Gurugram is facing compounding civic issues: floods, smog, cyber threats, unsafe streets, social disconnection. Yet no single agency can fix it alone.',
      },
      {
        type: 'p',
        text: 'This event is a collaborative action platform to collectively fund, build, and scale sustainable solutions.',
      },
    ],
  },
  {
    slug: '1930-cyber-walkathon',
    title: '1930 Cyber Walkathon',
    problem: 'cyber',
    dateLabel: '22 December 2024',
    timeLabel: null,
    endsAt: '2024-12-22T18:00:00+05:30',
    place: 'Mount Olympus School, Sector 79',
    image: '/images/events/cyber-walkathon.jpg',
    summary: 'A 1930-metre walk for cyber safety with Gurugram Police and Mount Olympus School.',
    body: [
      {
        type: 'p',
        text: 'Step into a safer digital future with the 1930 Cyber Walkathon, an awareness initiative led by Gurugram Police, Mount Olympus School, CSO, and Give Back to Gurugram.',
      },
      {
        type: 'p',
        text: 'The walk covers 1930 metres, symbolizing the 1930 Cyber Helpline number used to report cyber frauds. It brings together fitness, fun, and cyber awareness in an interactive format for all ages.',
      },
      { type: 'h', text: 'What was in store' },
      {
        type: 'li',
        items: [
          'Zumba warm-up to kickstart the day with energy',
          'Cyber-awareness checkpoints across the walk route',
        ],
      },
    ],
  },
  {
    slug: '1930-drum-circle',
    title: '1930 Drum Circle: Beat the Drum, Beat the Threat',
    problem: 'cyber',
    dateLabel: '16 January 2024',
    timeLabel: 'Evening',
    endsAt: '2024-01-16T22:00:00+05:30',
    place: 'Cyber Hub Amphitheatre',
    image: '/images/events/drum-circle.jpg',
    summary: 'A night of rhythm at Cyber Hub to raise awareness of the 1930 helpline.',
    body: [
      {
        type: 'p',
        text: 'On the evening of January 16, 2024, the Cyber Hub Amphitheatre transformed into a hub of rhythm and resilience as citizens, cyber professionals, and community leaders came together for a one-of-a-kind event: “Beat the Drum, Beat the Threat.”',
      },
      {
        type: 'p',
        text: 'The drum circle, organised by Give Back to Gurugram in collaboration with cyber safety partners, aimed to raise mass awareness around the 1930 Cyber Helpline, India’s official number to report online frauds and cybercrime.',
      },
      {
        type: 'li',
        items: [
          'Live drumming session: participants drummed in unison to symbolize collective action against digital threats.',
          'Cyber awareness talks: quick insights were shared throughout the session to help attendees recognize and report cyber frauds.',
        ],
      },
    ],
  },
];

export const eventBySlug = Object.fromEntries(events.map((e) => [e.slug, e]));
