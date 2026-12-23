// The ten problems. Text and figures for the first seven come from the old website
// and its 2025 proposals. Education, Hunger and Roads are new (isNew) and have no
// agreed goals yet, so `goals` stays empty until the team sets them.

export const problems = [
  {
    id: 'air',
    slug: 'air-pollution-free-gurugram',
    name: 'Air Pollution Free Gurugram',
    shortName: 'Air Pollution Free',
    icon: 'wind',
    color: 'var(--air)',
    isNew: false,
    tagline: 'Toxic air is choking Gurugram. It’s time we give our city a breath of fresh air.',
    joinLabel: 'Join the Clean Air Movement',
    image: '/images/problems/air-hero.jpg',
    sideImage: '/images/problems/air-1.jpg',
    problem:
      'In winter, PM2.5 often crosses 200 µg/m³. Schools move indoors, clinics fill up and the city loses its outdoor life for months.',
    places: ['NH-8', 'Dwarka Expressway', 'Sohna Road', 'MG Road'],
    mapPlaces: ['Sohna Road', 'IFFCO Chowk', 'Manesar'],
    causes: [
      'Diesel traffic and highway congestion',
      'Construction dust and debris',
      'Open burning, plus winter crop smoke',
    ],
    stats: [
      {
        value: '144 µg/m³',
        label: 'average PM2.5 in winter 2024–25',
      },
      {
        value: '15 µg/m³',
        label: 'WHO 24-hour guideline',
      },
      {
        value: '70%',
        label: 'of pollution from transport and construction dust',
      },
      {
        value: '23%',
        label: 'more respiratory illness in peak months',
      },
    ],
    vision:
      'A city where children play under blue skies and every colony helps bring the AQI down.',
    solution: [
      {
        title: 'Miyawaki forests',
        text: 'Dusty land turned into dense native micro-forests.',
      },
      {
        title: 'Construction dust control',
        text: 'Mist cannons, barricades and green mesh.',
      },
      {
        title: 'Real-time AQI monitors',
        text: 'Boards outside schools, hospitals and markets.',
      },
      {
        title: 'Clean mobility',
        text: 'EV fleets, carpooling and pooled school buses.',
      },
      {
        title: 'Green rooftops',
        text: 'Unused roofs turned into breathing spaces.',
      },
    ],
    goals: [
      {
        value: '25%',
        label: 'lower AQI in pilot areas',
      },
      {
        value: '10,000',
        label: 'trees planted',
      },
      {
        value: '50+',
        label: 'localities monitored',
      },
    ],
    activities: [
      {
        title: 'Breathe Again Zones',
        text: 'Adopt a green space at your RWA or school',
      },
      {
        title: 'Art for Air',
        text: 'Installations made from captured soot',
      },
      {
        title: 'My AQI, My Area',
        text: 'RWAs compete for the clean air badge',
      },
      {
        title: 'Clean Air Creators',
        text: 'Student climate-tech workshops',
      },
      {
        title: 'Green Miles',
        text: 'A mobility challenge for offices',
      },
    ],
    nominate: 'Nominate a school',
    group: 'Breathe Gurugram',
    question: 'Want to host a clean air zone or an art project?',
    proposal: 'https://docs.wixstatic.com/ugd/4738a7_244813c8f211458b90c5711fa3579945.pdf',
  },
  {
    id: 'water',
    slug: 'water-logging-free-gurugram',
    name: 'Water Logging Free Gurugram',
    shortName: 'Water Logging Free',
    icon: 'droplets',
    color: 'var(--water)',
    isNew: false,
    tagline:
      'Every monsoon, Gurugram floods. Not from rivers, but from blocked drains and broken planning.',
    joinLabel: 'Join the Solution',
    image: '/images/problems/water-hero.jpg',
    sideImage: '/images/problems/water-1.jpg',
    problem:
      'Roads turn into rivers, homes are waterlogged and office districts grind to a halt. Natural channels, johads and green buffers have been built over or filled with debris.',
    places: ['Sohna Road', 'IFFCO Chowk', 'Cyber City', 'Palam Vihar', 'Sector 45'],
    mapPlaces: ['Sohna Road', 'IFFCO Chowk', 'Cyber City', 'Palam Vihar', 'Sector 45'],
    causes: [
      'Drains blocked, broken or missing',
      'Construction over natural water channels',
      'Ponds and wetlands lost to building',
    ],
    stats: [
      {
        value: '153',
        label: 'waterlogging-prone locations across the city',
      },
      {
        value: '18 to 50',
        label: 'rise in minor flooding spots',
      },
      {
        value: '₹503 crore',
        label: 'spent on drains and sewers, 2016–25',
      },
      {
        value: '400',
        label: 'distress calls in one 2025 monsoon event',
      },
    ],
    vision:
      'A city where roads stay dry in heavy rain, and every shower refills the ground beneath us.',
    solution: [
      {
        title: 'Khambhati Kuva revival',
        text: 'Old recharge wells cleaned and made to work again.',
      },
      {
        title: 'Urban recharge wells',
        text: 'Pits near malls, parks and colonies where runoff is highest.',
      },
      {
        title: 'Stormwater audits',
        text: 'Experts check flood-prone zones and suggest fixes.',
      },
      {
        title: 'Campus harvesting',
        text: 'Rooftop and surface recharge for offices and schools.',
      },
      {
        title: 'Ecobloc drains',
        text: 'Recycled-plastic drains that capture rainwater.',
      },
    ],
    goals: [
      {
        value: '100+',
        label: 'recharge wells',
      },
      {
        value: '3 km',
        label: 'of drains restored',
      },
      {
        value: '50%',
        label: 'fewer flooded stretches in pilot zones',
      },
    ],
    activities: [
      {
        title: 'Map My Drain',
        text: 'Residents map every blocked drain',
      },
      {
        title: 'Rain Garden Challenge',
        text: 'Sponsor a green absorption zone',
      },
      {
        title: 'Stay Dry Alerts',
        text: 'Flood warnings on WhatsApp',
      },
      {
        title: 'Art for Drain Revival',
        text: 'Murals that keep drains visible and clean',
      },
      {
        title: 'Corporate Water Warriors',
        text: 'Water projects at the workplace',
      },
    ],
    nominate: 'Nominate a colony',
    group: 'Rainproof Gurugram',
    question: 'Want to map a flood zone or build a rain garden?',
    proposal: 'https://docs.wixstatic.com/ugd/4738a7_218c525d644f466b8f534e70d068ad39.pdf',
  },
  {
    id: 'clean',
    slug: 'clean-gurugram',
    name: 'Clean Gurugram',
    shortName: 'Clean',
    icon: 'recycle',
    color: 'var(--clean)',
    isNew: false,
    tagline: 'A citizen-led movement turning public spaces around, one lane at a time.',
    joinLabel: 'Be a Clean Champion',
    image: '/images/problems/clean-hero.jpg',
    sideImage: '/images/problems/clean-1.jpg',
    problem:
      'Most of the city’s waste ends up at Bandhwari, a garbage mountain leaking into the Aravallis. Mixed waste is the root of the problem.',
    places: ['Bandhwari', 'Gurgaon–Faridabad Road', 'Sector 44', 'Palam Vihar', 'MG Road'],
    mapPlaces: ['Palam Vihar', 'IFFCO Chowk'],
    causes: [
      'Landfill processes far less than it receives',
      'Low segregation at home and work',
      'Too few sanitation workers, poor conditions',
    ],
    stats: [
      {
        value: '1,100–1,600',
        label: 'tonnes of waste every day',
      },
      {
        value: '20–25%',
        label: 'of it is treated',
      },
      {
        value: '37 m',
        label: 'height of the Bandhwari landfill',
      },
      {
        value: '70%',
        label: 'of waste is mixed, not segregated',
      },
    ],
    vision: 'A zero-waste city where waste becomes compost, products and dignified work.',
    solution: [
      {
        title: 'Door-to-door segregation',
        text: 'Colour-coded bins, training and weekly audits.',
      },
      {
        title: 'Urban composting',
        text: 'Units in parks, schools and campuses.',
      },
      {
        title: 'Plastic to product',
        text: 'Old plastic becomes benches and planters.',
      },
      {
        title: 'Circular education',
        text: 'Games and drives for students and staff.',
      },
      {
        title: 'Corporate waste audits',
        text: 'Clear steps to cut office waste.',
      },
    ],
    goals: [
      {
        value: '90%',
        label: 'segregation in pilot areas',
      },
      {
        value: '10',
        label: 'compost pits',
      },
      {
        value: '3',
        label: 'recovery facilities',
      },
    ],
    activities: [
      {
        title: 'Waste to Art Festival',
        text: 'Upcycled work on public show',
      },
      {
        title: 'Adopt-a-Spot',
        text: 'RWAs and companies keep one place clean',
      },
      {
        title: 'Zero Waste Champion',
        text: 'A badge for low-waste communities',
      },
      {
        title: 'Eco-Marketplace',
        text: 'Buy and sell recycled products',
      },
      {
        title: 'Waste Worker Welfare',
        text: 'Health, insurance and training',
      },
    ],
    nominate: 'Nominate a location',
    group: 'Clean Gurugram Collective',
    question: 'Ready to adopt a spot or host a clean-up?',
    proposal: 'https://docs.wixstatic.com/ugd/4738a7_f938ad2958e647f197db77eeb36b4151.pdf',
  },
  {
    id: 'education',
    slug: '100-percent-education',
    name: '100% Education',
    shortName: '100% Education',
    icon: 'graduation-cap',
    color: 'var(--education)',
    isNew: true,
    tagline: 'Every child in Gurugram in school, learning, and ready for what comes next.',
    joinLabel: 'Help a Child Learn',
    image: '/images/site/students.jpg',
    sideImage: '/images/problems/education-hero.jpg',
    problem:
      'In a city of offices and towers, some children still miss school, fall behind or leave early. Families move for work, fees add up and help is hard to find.',
    places: ['Urban villages', 'Construction sites', 'Old Gurugram', 'Migrant settlements'],
    mapPlaces: [],
    causes: [
      'Families that move with work',
      'Few free places to study after school',
      'Little guidance on courses and jobs',
    ],
    stats: [
      {
        value: '88.5%',
        label: 'literacy, 2025 estimate from our city guide',
      },
    ],
    vision: 'A city where no child is out of school, and every young person has a next step.',
    solution: [
      {
        title: 'Find every child',
        text: 'Local volunteers list children who are out of school.',
      },
      {
        title: 'Bridge classes',
        text: 'Short courses that help children return to class.',
      },
      {
        title: 'After-school study rooms',
        text: 'Safe, quiet places run with RWAs and schools.',
      },
      {
        title: 'Mentors from offices',
        text: 'Professionals give one hour a week.',
      },
      {
        title: 'Skills and first jobs',
        text: 'Links to courses, internships and employers.',
      },
    ],
    goals: [],
    activities: [
      {
        title: 'Youth Action Clubs',
        text: 'Students work on real city problems',
      },
      {
        title: 'Books for All',
        text: 'Collect, sort and share',
      },
      {
        title: 'One Hour Mentor',
        text: 'Office teams teach near work',
      },
      {
        title: 'Digital Classroom Drive',
        text: 'Devices that find a second life',
      },
      {
        title: 'Career Saturdays',
        text: 'Local companies open their doors',
      },
    ],
    nominate: 'Nominate a school',
    group: '100% Education',
    question: 'Can your school or office host a study room?',
    proposal: null,
  },
  {
    id: 'hunger',
    slug: 'zero-hunger',
    name: 'Zero Hunger',
    shortName: 'Zero Hunger',
    icon: 'soup',
    color: 'var(--hunger)',
    isNew: true,
    tagline: 'Good food reaches people, not bins.',
    joinLabel: 'Share a Meal',
    image: '/images/site/gathering.jpg',
    sideImage: '/images/site/community.jpg',
    problem:
      'Food is thrown away in one part of the city while families in another part skip meals. The missing link is safe collection, timing and people.',
    places: [
      'Construction sites',
      'Labour chowks',
      'Migrant settlements',
      'Hospital waiting areas',
    ],
    mapPlaces: [],
    causes: [
      'Surplus food with no safe pick-up',
      'Families missing from support lists',
      'No shared map of need and supply',
    ],
    stats: [],
    vision: 'A city where surplus finds a plate the same day, and no family sleeps hungry.',
    solution: [
      {
        title: 'Food rescue network',
        text: 'Hotels, offices and halls share safe surplus.',
      },
      {
        title: 'Community kitchens',
        text: 'Regular meals at fixed places and times.',
      },
      {
        title: 'Community fridges',
        text: 'Neighbourhood points checked every day.',
      },
      {
        title: 'Ration support',
        text: 'Help with papers and entitlements.',
      },
      {
        title: 'Need map',
        text: 'See where meals are short, and act there.',
      },
    ],
    goals: [],
    activities: [
      {
        title: 'Share a Meal',
        text: 'Homes and societies cook a little extra',
      },
      {
        title: 'Hotel Rescue Run',
        text: 'Evening pick-ups from kitchens',
      },
      {
        title: 'Office Lunch Pledge',
        text: 'Teams sponsor a day of meals',
      },
      {
        title: 'Kitchen Gardens',
        text: 'Grow food in schools and societies',
      },
      {
        title: 'Festival Food Drive',
        text: 'No leftovers after celebrations',
      },
    ],
    nominate: 'Nominate a location',
    group: 'Zero Hunger',
    question: 'Does your kitchen have safe surplus food?',
    proposal: null,
  },
  {
    id: 'women',
    slug: 'women-safe-gurugram',
    name: 'Women Safe Gurugram',
    shortName: 'Women Safe',
    icon: 'person-standing',
    color: 'var(--women)',
    isNew: false,
    tagline: 'Every woman deserves to feel safe. Anytime, anywhere.',
    joinLabel: 'Support the Movement',
    image: '/images/problems/women-hero.jpg',
    sideImage: '/images/problems/women-1.jpg',
    problem:
      'A walk home after dark can feel like a risk. Poor lighting, unwatched spaces and silence around harassment keep women off the streets.',
    places: ['IFFCO Chowk metro', 'Sikanderpur metro', 'MG Road', 'Sector 15', 'Sector 56'],
    mapPlaces: ['IFFCO Chowk'],
    causes: [
      'Dark stretches near metro exits and bus stops',
      'Harassment that goes unreported',
      'Few trained people to step in',
    ],
    stats: [
      {
        value: '1,727',
        label: 'crimes against women reported in 2024',
      },
      {
        value: '2,678',
        label: 'complaints received by police in 2024',
      },
      {
        value: '38%',
        label: 'of women avoid going out after 8 pm',
      },
      {
        value: '74%',
        label: 'feel safer where there are lights and CCTV',
      },
    ],
    vision:
      'A city where women walk freely at night, and everyone shares the job of keeping it that way.',
    solution: [
      {
        title: 'Shero Circles',
        text: 'Trained women volunteers in parks and markets.',
      },
      {
        title: 'Lights and CCTV',
        text: 'Dark zones lit and monitored.',
      },
      {
        title: 'Adopt-a-street',
        text: 'Companies fund safer public corridors.',
      },
      {
        title: 'Workshops',
        text: 'Bystander and harassment training.',
      },
      {
        title: 'Safety map',
        text: 'Residents mark safe and unsafe areas.',
      },
    ],
    goals: [
      {
        value: '1 lakh',
        label: 'women reached',
      },
      {
        value: '250+',
        label: 'safe zones',
      },
      {
        value: '1,000',
        label: 'trained responders',
      },
    ],
    activities: [
      {
        title: 'Helpline Walls',
        text: '112 and 181, visible across the city',
      },
      {
        title: 'She Walks Gurugram',
        text: 'A night walk to reclaim the streets',
      },
      {
        title: 'Safe City Art Festival',
        text: 'Murals that change a street',
      },
      {
        title: 'Gurugram Safety Audit',
        text: 'Mapped ratings by residents',
      },
      {
        title: 'SafeRides',
        text: 'Safer commutes with mobility partners',
      },
    ],
    nominate: 'Nominate a campus',
    group: 'Safe Streets Gurugram',
    question: 'Want to light a street or start a Shero Circle?',
    proposal: 'https://docs.wixstatic.com/ugd/4738a7_47259136307a41898e9484b1472bede3.pdf',
  },
  {
    id: 'cyber',
    slug: 'cyber-safe-gurugram',
    name: 'Cyber Safe Gurugram',
    shortName: 'Cyber Safe',
    icon: 'shield-check',
    color: 'var(--cyber)',
    isNew: false,
    tagline:
      'From phishing links to hacked accounts, the digital threat is real, rising and often ignored.',
    joinLabel: 'Become a Cyber Champion',
    image: '/images/problems/cyber-hero.jpg',
    sideImage: '/images/problems/cyber-1.jpg',
    problem:
      'Complaints nearly tripled in two years. Many cases, especially sextortion, data leaks and identity fraud, are never reported because of fear and stigma.',
    places: ['Cyber City', 'Golf Course Road', 'DLF Phases', 'Sohna Road', 'Palam Vihar'],
    mapPlaces: ['Cyber City', 'Sohna Road', 'Palam Vihar'],
    causes: [
      'Most people cannot spot a fake link or login page',
      'Weak, reused passwords and no two-step login',
      'Few victims call 1930 in time',
    ],
    stats: [
      {
        value: '32,755',
        label: 'cybercrime complaints in 2023',
      },
      {
        value: '11,282',
        label: 'complaints two years earlier',
      },
      {
        value: '₹210 crore',
        label: 'lost in 2023',
      },
      {
        value: '₹25 crore',
        label: 'recovered',
      },
    ],
    vision:
      'A city where every click is confident and every resident knows what to do in the first hour.',
    solution: [
      {
        title: 'Cyber clubs in schools',
        text: 'Students learn to spot scams and teach others.',
      },
      {
        title: 'Senior Cyber Marshals',
        text: 'Trained volunteers guide older residents.',
      },
      {
        title: '1930 helpline drives',
        text: 'Radio, reels and banners for the national helpline.',
      },
      {
        title: 'Corporate toolkits',
        text: 'Workshops, mock attacks and monthly checklists.',
      },
      {
        title: 'WhatsApp safety series',
        text: 'Short tips that families can forward.',
      },
    ],
    goals: [
      {
        value: '1 lakh',
        label: 'students as Cyber Champs',
      },
      {
        value: '50,000',
        label: 'seniors as Cyber Marshals',
      },
      {
        value: '10 + 10',
        label: 'schools and RWAs in the pilot',
      },
    ],
    activities: [
      {
        title: 'Cyber Champs',
        text: 'Peer-led safety in schools and colleges',
      },
      {
        title: 'Cyber Marshals',
        text: 'Senior citizens guarding their RWAs',
      },
      {
        title: 'Cyber Gurus',
        text: 'Radio show on 93.5 FM',
      },
      {
        title: 'Cyber Panchayats',
        text: 'Sessions in urban villages',
      },
      {
        title: 'Web series',
        text: 'Real scams, told as stories',
      },
    ],
    nominate: 'Nominate a school',
    group: 'Cyber Safe Gurugram',
    question: 'Want a cyber safety session at your school, office or RWA?',
    proposal: 'https://docs.wixstatic.com/ugd/4738a7_48eb02a9848547179012be711347019b.pdf',
  },
  {
    id: 'roads',
    slug: 'roads-and-traffic',
    name: 'Roads & Traffic',
    shortName: 'Roads & Traffic',
    icon: 'car',
    color: 'var(--roads)',
    isNew: true,
    tagline: 'Safer roads, shorter jams and streets that people can walk.',
    joinLabel: 'Fix My Route',
    image: '/images/site/city-street.jpg',
    sideImage: '/images/site/road-traffic.jpg',
    problem:
      'The city was built for cars, and cars now stand still in it. Broken stretches, missing footpaths and weak last-mile links make a short trip hard.',
    places: ['NH-48', 'Dwarka Expressway', 'Golf Course Road', 'Metro exits'],
    mapPlaces: ['Cyber City', 'IFFCO Chowk', 'Manesar'],
    causes: [
      'Too many single-person car trips',
      'Footpaths and crossings that stop midway',
      'Few reliable last-mile options',
    ],
    stats: [
      {
        value: '60+',
        label: 'stretches reported with potholes or damage',
      },
      {
        value: '2+ hours',
        label: 'peak jams on the Delhi–Gurugram Expressway',
      },
      {
        value: '12–15%',
        label: 'of residents use public transport regularly',
      },
      {
        value: 'Under 150',
        label: 'public EV charging stations',
      },
    ],
    vision: 'A city where a child can walk to school and a worker can get home on time.',
    solution: [
      {
        title: 'Safe school routes',
        text: 'Crossings, footpaths and slow zones near schools.',
      },
      {
        title: 'Pothole reporting',
        text: 'A photo, a place and a public status.',
      },
      {
        title: 'Last-mile links',
        text: 'Shared rides between metro, home and work.',
      },
      {
        title: 'Office carpools',
        text: 'Companies pool trips on the same routes.',
      },
      {
        title: 'Junction audits',
        text: 'Residents and experts study one crossing at a time.',
      },
    ],
    goals: [],
    activities: [
      {
        title: 'Fix My Route',
        text: 'Walk a route, list what is broken',
      },
      {
        title: 'Safe School Zones',
        text: 'Slow streets at the school gate',
      },
      {
        title: 'Car-Free Day',
        text: 'One street, one morning, no cars',
      },
      {
        title: 'Pool to Work',
        text: 'Office teams share the ride',
      },
      {
        title: 'Junction Heroes',
        text: 'Volunteers at the hardest crossings',
      },
    ],
    nominate: 'Nominate a junction',
    group: 'Roads & Traffic',
    question: 'Which junction should we look at first?',
    proposal: null,
  },
  {
    id: 'green',
    slug: 'green-gurugram',
    name: 'Green Gurugram',
    shortName: 'Green',
    icon: 'trees',
    color: 'var(--green-strong)',
    isNew: false,
    tagline: 'As buildings rise, trees fall. Without green lungs, Gurugram can’t breathe.',
    joinLabel: 'Plant a Tree, Grow a Legacy',
    image: '/images/problems/green-hero.jpg',
    sideImage: '/images/problems/green-1.jpg',
    problem:
      'Unchecked construction and illegal land use are shrinking the Aravallis and the city’s last green pockets, often with no replanting plan.',
    places: ['Gwal Pahari', 'Basai Wetland', 'Mangar Bani', 'Bandhwari'],
    mapPlaces: ['Sultanpur', 'Badshahpur'],
    causes: [
      'Encroachment on protected land',
      'Trees cut without replacement',
      'Heat and dust from bare plots',
    ],
    stats: [
      {
        value: '10.8% to 6.7%',
        label: 'fall in tree and forest cover, 2011–2023',
      },
      {
        value: '1,100+',
        label: 'trees cut illegally, 2022–24',
      },
      {
        value: '2.5°C',
        label: 'rise in urban temperature over 20 years',
      },
      {
        value: '344',
        label: 'trees cut along one road',
      },
    ],
    vision: 'Forests inside the city, green roofs above it, and the Aravallis protected around it.',
    solution: [
      {
        title: 'Miyawaki forests',
        text: 'Fast, dense forests on unused land.',
      },
      {
        title: 'Green Campus Challenge',
        text: 'Schools and companies compete to go green.',
      },
      {
        title: 'Tree tracker',
        text: 'Every tree tagged, mapped and followed.',
      },
      {
        title: 'Biodiversity corridors',
        text: 'Linked patches for birds and pollinators.',
      },
      {
        title: 'Sapling kits',
        text: 'Native plants for homes at festival time.',
      },
    ],
    goals: [
      {
        value: '50,000',
        label: 'trees by 2026',
      },
      {
        value: '20',
        label: 'micro-forests',
      },
      {
        value: '100',
        label: 'green rooftops',
      },
    ],
    activities: [
      {
        title: 'Adopt-a-Forest',
        text: 'Look after an urban forest zone',
      },
      {
        title: 'Miyawaki Challenge',
        text: 'Compete to grow a micro-forest',
      },
      {
        title: 'Tree Guardians',
        text: 'Volunteers who keep saplings alive',
      },
      {
        title: 'Green Cover Audit',
        text: 'Mapped progress, area by area',
      },
      {
        title: 'Corporate Green Miles',
        text: 'Plantation tied to ESG goals',
      },
    ],
    nominate: 'Nominate a space',
    group: 'Green Aravallis Guardians',
    question: 'Ready to adopt a forest or start a rooftop garden?',
    proposal: 'https://docs.wixstatic.com/ugd/4738a7_1f3c1104bbb445aeb9a8bfe4b224de7b.pdf',
  },
  {
    id: 'united',
    slug: 'united-gurugram',
    name: 'United Gurugram',
    shortName: 'United',
    icon: 'users',
    color: 'var(--united)',
    isNew: false,
    tagline: 'One city. Many voices. One future.',
    joinLabel: 'Join the Circle',
    image: '/images/problems/united-hero.jpg',
    sideImage: '/images/problems/united-1.jpg',
    problem:
      'Glass towers share walls with old villages, yet people rarely meet. Citizens act alone, companies invest alone, and efforts overlap.',
    places: ['Urban villages', 'Gated societies', 'Offices', 'Schools and colleges'],
    mapPlaces: [],
    causes: [
      'Few shared civic spaces',
      'RWAs, villages and offices work in silos',
      'Residents do not know where to start',
    ],
    stats: [
      {
        value: '300+',
        label: 'urban villages and settlements beside elite sectors',
      },
      {
        value: '250+',
        label: 'registered RWAs',
      },
      {
        value: '44%',
        label: 'of residents feel cut off from civic life',
      },
      {
        value: '72%',
        label: 'want more direct say in development',
      },
    ],
    vision: 'One team, one voice: a city where every Gurugrammer gives something back.',
    solution: [
      {
        title: 'Dialogue circles',
        text: 'Monthly meetings across communities.',
      },
      {
        title: 'Youth civic clubs',
        text: 'Students solve real local problems.',
      },
      {
        title: 'Storytelling',
        text: 'Stories of people who worked together.',
      },
      {
        title: 'Public events',
        text: 'Cleanathons, murals and shared meals.',
      },
      {
        title: 'WhatsApp radio',
        text: 'Local audio and neighbourhood news.',
      },
    ],
    goals: [
      {
        value: '1 lakh',
        label: 'citizens taking part',
      },
      {
        value: '100',
        label: 'events',
      },
      {
        value: '500+',
        label: 'local issues solved',
      },
    ],
    activities: [
      {
        title: 'Civic Saturdays',
        text: 'One morning, one neighbourhood fix',
      },
      {
        title: 'Ward Champions',
        text: 'A named volunteer lead in every ward',
      },
      {
        title: 'Voice of Gurugram',
        text: 'Open sessions on local problems',
      },
      {
        title: 'Community Connectors',
        text: 'Volunteers who link RWAs and villages',
      },
      {
        title: 'Unity Mural',
        text: 'A wall painted by many hands',
      },
    ],
    nominate: 'Nominate a ward',
    group: 'One Gurugram Circle',
    question: 'Want to bring two neighbourhoods together?',
    proposal: 'https://docs.wixstatic.com/ugd/4738a7_962213f726154c11abce1e149d6da223.pdf',
  },
];

export const problemById = Object.fromEntries(problems.map((p) => [p.id, p]));
export const problemBySlug = Object.fromEntries(problems.map((p) => [p.slug, p]));
