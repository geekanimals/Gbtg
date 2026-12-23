// City OS: structure and process from the plan. It holds no live numbers. Figures shown in
// City OS come from data/problems.js and are labelled as reported figures.

export const missionSteps = [
  { title: 'Ask', text: 'Name the problem', icon: 'message-circle' },
  { title: 'Validate', text: 'Check the facts', icon: 'search' },
  { title: 'Table', text: 'Bring people', icon: 'users' },
  { title: 'Align', text: 'Agree roles', icon: 'target' },
  { title: 'Build', text: 'Plan and fund', icon: 'layers' },
  { title: 'Act', text: '90-day plan', icon: 'play' },
  { title: 'Measure', text: 'Track results', icon: 'chart-column' },
  { title: 'Review', text: 'Learn, decide', icon: 'circle-check' },
];

export const waysToJoin = [
  { title: 'Fund', text: 'Support a project with money', icon: 'coins', href: '/donate' },
  {
    title: 'Volunteer',
    text: 'Give your time and skills',
    icon: 'hand-heart',
    href: '/get-involved',
  },
  { title: 'Partner', text: 'Work on it together', icon: 'handshake', href: '/partners' },
  {
    title: 'Innovate',
    text: 'Test a solution in the city',
    icon: 'lightbulb',
    href: '/city-os/sandbox',
  },
];

// What each kind of group can bring to a table, and what it needs back.
export const tableSeats = [
  {
    group: 'City planning body',
    icon: 'landmark',
    gives: 'Maps, approvals',
    asks: 'Site partners, CSR support',
  },
  {
    group: 'Municipal body',
    icon: 'building-2',
    gives: 'Site access, crews',
    asks: 'Residents who report and watch',
  },
  { group: 'RWA network', icon: 'house', gives: 'Local sites, upkeep', asks: 'Technical audits' },
  {
    group: 'Corporate partners',
    icon: 'briefcase',
    gives: 'Money, tools, volunteers',
    asks: 'Clear reports',
  },
  {
    group: 'Schools & colleges',
    icon: 'school',
    gives: 'Student teams',
    asks: 'Training, safe site visits',
  },
];

export const ninetyDayPlan = [
  {
    days: 'Days 1–30',
    title: 'Prepare',
    items: ['Agree the final list of places', 'Bring in RWAs', 'Audit each site'],
  },
  {
    days: 'Days 31–60',
    title: 'Work',
    items: ['Work begins on the ground', 'Volunteer drives', 'Workshops with residents'],
  },
  {
    days: 'Days 61–90',
    title: 'Check',
    items: ['Measure what changed', 'Publish a report', 'Choose the next sites'],
  },
];

export const council = {
  capacities: [
    { title: 'Public Systems', text: 'Approvals and departments', icon: 'landmark' },
    { title: 'Community', text: 'Neighbourhood knowledge', icon: 'house' },
    { title: 'Enterprise & Industry', text: 'Operations and technology', icon: 'building-2' },
    { title: 'Capital & Philanthropy', text: 'CSR, grants and funds', icon: 'coins' },
    { title: 'Knowledge & Evidence', text: 'Research, health, planning', icon: 'graduation-cap' },
    { title: 'Technology & Innovation', text: 'Data, sensors and AI', icon: 'cpu' },
    { title: 'Youth & Future', text: 'The next generation’s voice', icon: 'sprout' },
    { title: 'Communications', text: 'Media and behaviour', icon: 'megaphone' },
  ],
  principles: [
    'What you bring matters, not your title',
    'Seats cannot be bought',
    'Funding gives no veto',
    'Interests are declared',
    'Affected communities speak first',
  ],
  decisions: [
    { title: 'Choose the lead missions', text: 'Three to five of ten' },
    { title: 'Approve the founding charter', text: 'Review of the draft' },
    { title: 'Interest declarations', text: 'Before any funding decision' },
  ],
};

export const gatewayRoles = [
  {
    title: 'Citizen',
    text: 'Volunteer and act near home',
    image: '/images/problems/education-hero.jpg',
    href: '/signup',
  },
  {
    title: 'Corporate / CSR',
    text: 'Choose a project and see its results',
    image: '/images/site/city-offices.jpg',
    href: '/partners/corporates',
  },
  {
    title: 'Government',
    text: 'Join a table and share what is planned',
    image: '/images/site/city-towers.jpg',
    href: '/partners/government',
  },
  {
    title: 'Start-up',
    text: 'Test a solution with the city',
    image: '/images/site/rapid-metro.jpg',
    href: '/city-os/sandbox',
  },
  {
    title: 'NGO',
    text: 'Bring your programme to new areas',
    image: '/images/problems/green-hero.jpg',
    href: '/partners/ngos',
  },
  {
    title: 'School / College',
    text: 'Start a student chapter',
    image: '/images/site/students.jpg',
    href: '/partners/schools-and-colleges',
  },
];

export const gatewaySteps = [
  'We check your details',
  'We suggest a mission and a table',
  'You meet the people already working on it',
  'Your part is recorded and visible',
];

export const pilotSteps = [
  { title: 'Challenge', text: 'The city names a need' },
  { title: 'Match', text: 'Your solution is reviewed' },
  { title: 'Site', text: 'A ward or campus says yes' },
  { title: 'Test', text: 'Run it for a fixed time' },
  { title: 'Evidence', text: 'Keep, change or stop' },
];

export const challenges = [
  {
    problem: 'water',
    title: 'Know a street will flood, one hour early',
    text: 'Sensors, maps, WhatsApp alerts',
  },
  {
    problem: 'air',
    title: 'Cut dust at small building sites',
    text: 'Low-cost covers, misting, checks',
  },
  {
    problem: 'clean',
    title: 'Make sorting easy in tall buildings',
    text: 'Bins, chutes, tracking',
  },
  {
    problem: 'roads',
    title: 'A safer last kilometre from the metro',
    text: 'Shuttles, lights, cycle links',
  },
];

// Before-and-after figures that the old website reported, used in Impact Reports.
export const reportedTrends = [
  {
    problem: 'cyber',
    title: 'Cybercrime complaints in a year',
    from: { label: '2021', value: 11282, text: '11,282' },
    to: { label: '2023', value: 32755, text: '32,755' },
  },
  {
    problem: 'green',
    title: 'Tree and forest cover',
    from: { label: '2011', value: 10.8, text: '10.8%' },
    to: { label: '2023', value: 6.7, text: '6.7%' },
  },
  {
    problem: 'water',
    title: 'Places with minor flooding',
    from: { label: 'Earlier survey', value: 18, text: '18' },
    to: { label: '2025 survey', value: 50, text: '50' },
  },
];
