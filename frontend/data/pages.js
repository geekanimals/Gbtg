// The texts of the website's pages, as they were first written. The team changes them in the admin
// panel (Content); these are shown while there is no backend. Field names match
// backend/src/content/pages.js.

// Heading, text and big photo at the top of each page.
export const pageHeads = [
  {
    slug: 'home',
    name: 'Home',
    title: 'Let’s fix Gurugram, together.',
    text: 'Join the citizen-powered movement solving the city’s biggest problems. Open to everyone who lives, works or studies here.',
    image: '/images/site/hero-saplings.jpg',
  },
  {
    slug: 'about',
    name: 'About us',
    title: 'It starts with people who live here.',
    text: 'We bring residents, corporates and authorities together to solve what Gurugram struggles with most.',
    image: '/images/site/community.jpg',
  },
  {
    slug: 'gurugram',
    name: 'About Gurugram',
    title: 'From Millennium City to Mission City',
    text: 'A village named after a teacher, now one of India’s busiest cities. Here is what it is, and what it needs.',
    image: '/images/site/city-skyline.jpg',
  },
  {
    slug: 'problems',
    name: 'Problems & Solutions',
    title: 'Ten problems. One city working on them.',
    text: 'Pick the one you care about. Each page shows what is wrong, what is being done and how to help.',
    image: '',
  },
  {
    slug: 'scams',
    name: 'Scam library ({count} is the number of scams)',
    title: '{count} scams, explained simply.',
    text: 'Search by name or by what happened to you.',
    image: '',
  },
  {
    slug: 'stories',
    name: 'Success Stories',
    title: 'What was done, and who did it.',
    text: 'Work with schools, companies, hospitals and the police across the city.',
    image: '',
  },
  {
    slug: 'events',
    name: 'Events',
    title: 'Be part of the change. Come to an event.',
    text: 'Clean-ups, walks, workshops and city gatherings.',
    image: '/images/problems/education-hero.jpg',
  },
  {
    slug: 'news',
    name: 'City News',
    title: 'City news',
    text: 'Updates, explainers and stories, sorted by problem.',
    image: '',
  },
  {
    slug: 'media',
    name: 'Media Library',
    title: 'Media library',
    text: 'Campaign pictures, event posters and press cuttings.',
    image: '',
  },
  {
    slug: 'directory',
    name: 'City Directory',
    title: 'Find who does what in Gurugram.',
    text: 'Public bodies, companies, schools, NGOs and media we have profiled. A profile is not an endorsement and does not mean a signed partnership.',
    image: '',
  },
  {
    slug: 'partners',
    name: 'Partners',
    title: 'Give back to get more.',
    text: 'Bring what you can. Ask for what you need. Find your group below.',
    image: '/images/site/hero-saplings.jpg',
  },
  {
    slug: 'members',
    name: 'Members Only',
    title: 'Your city, your impact.',
    text: 'Do small tasks near home, earn points and see what your neighbourhood has done.',
    image: '/images/site/hero-saplings.jpg',
  },
  {
    slug: 'get-involved',
    name: 'Get Involved',
    title: 'Be part of the change Gurugram needs.',
    text: 'Give time, skills, space or funds. Start with whatever you have.',
    image: '/images/site/clean-drive.jpg',
  },
  {
    slug: 'register-neighbourhood',
    name: 'Register Your Neighbourhood',
    title: 'Bring your neighbourhood’s ideas to life.',
    text: 'A six-month programme with Neighbourhoods of the Future, for 20 to 25 communities.',
    image: '/images/problems/united-1.jpg',
  },
  {
    slug: 'donate',
    name: 'Donate',
    title: 'Fund a fix, not a slogan.',
    text: 'Choose one problem, or let us send it where it is needed most.',
    image: '/images/problems/green-hero.jpg',
  },
  {
    slug: 'ideas',
    name: 'Campaigns and solutions',
    title: 'Ideas from people who live here.',
    text: 'Members start campaigns and propose solutions. Support one, or share your own.',
  },
  {
    slug: 'action-ledger',
    name: 'Action Ledger',
    title: 'See where every rupee goes.',
    text: 'Money given to Give Back To Gurugram, and what it was used for.',
  },
  {
    slug: 'businesses',
    name: 'Local businesses',
    title: 'Eat, shop and book where the city wins.',
    text: 'Local businesses that support Gurugram, with offers for our members.',
  },
  {
    slug: 'newsletters',
    name: 'The Gurugram Monthly (newsletter)',
    title: 'The Gurugram Monthly',
    text: 'The city’s official unofficial digest: what happened this month, who stepped up and what changed.',
  },
];

export const siteInfo = {
  description:
    'A citizen-powered movement that brings residents, companies, schools and government together to solve Gurugram’s biggest problems.',
  footerText: 'Everyone who benefits from Gurugram should be able to give something back.',
  email: 'seal@givebacktogurugram.com',
  phone: '+91 93421 17255',
  owner: 'Give Back Collective Foundation',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/givebacktogurugram' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/givebacktogurugram1' },
    { label: 'Facebook', href: 'https://www.facebook.com/givebacktogurugram' },
    { label: 'YouTube', href: 'https://www.youtube.com/@GiveBackToGurugram' },
    { label: 'X', href: 'https://x.com/givebacktoggm' },
  ],
  songTitle: 'The Gurugram Song',
  songText:
    'An original song about the city, its people and the way we move together. Play it, share it, sing along.',
  songImage: '/images/site/city-skyline.jpg',
  songVideo: 'https://youtu.be/fBGh4AdLnXw',
  songSpotify: 'https://open.spotify.com/track/13iaAoZsGYYQJEh2rx88ye',
  songAppleMusic: 'https://music.apple.com/in/album/1737964266',
  magazine: 'https://gbtg.my.canva.site/original-size-magazine-gbtg',
  magazineImage: '/images/site/magazine.jpg',
  joinTitle: 'Pick one problem. Give one hour.',
  joinText:
    'You do not need to be an expert. Choose what bothers you most and we will show you a first step nearby.',
};

export const homePage = {
  storyTitle: 'Gurugram gives us so much. Let’s give back.',
  storyLead:
    'Give Back To Gurugram brings residents, companies, schools and government to one table. People bring problems. Others bring skills, money or time. We connect them, start small and show what changed.',
  storyText: 'It is a permanent city platform, not a one-time campaign.',
  numbers: [
    { value: '153', label: 'places prone to waterlogging' },
    { value: '1,100–1,600', label: 'tonnes of waste a day, most of it untreated' },
    { value: '32,755', label: 'cybercrime complaints in 2023' },
    { value: '144 µg/m³', label: 'average PM2.5 in winter 2024–25, against a guideline of 15' },
  ],
};

export const aboutPage = {
  whyLead:
    'Gurugram has people with problems, people with solutions and people with resources. They rarely meet.',
  whyText:
    'Our platform serves as a hub where all stakeholders of the city come together to make a difference. We believe in the power of community engagement and connection to drive positive change.',
  mission:
    'To bridge the gap between residents, corporates and authorities, facilitating meaningful partnerships that address the needs of our community. We work with the police and other government bodies on campaigns that promote safety, well-being, sustainability and prosperity in Gurugram.',
  vision:
    'A city where every voice is heard and every individual can thrive: a vibrant and inclusive Gurugram, built by the collective efforts and talents of its residents.',
  steps: [
    { title: 'Ask', text: 'A neighbourhood names a problem.' },
    { title: 'Check', text: 'We verify it on the ground.' },
    { title: 'Align', text: 'Partners agree who does what.' },
    { title: 'Act', text: 'A 90-day plan begins.' },
    { title: 'Measure', text: 'We go back and share results.' },
  ],
  pillars: [
    {
      title: 'Sustainability & growth',
      text: 'Practices that preserve the environment, enhance resilience and promote equitable development.',
      icon: 'sprout',
    },
    {
      title: 'Empowerment & inclusion',
      text: 'Opportunities for all members of Gurugram’s diverse community to thrive and succeed.',
      icon: 'users',
    },
    {
      title: 'Collaborative action',
      text: 'Partners pool resources, expertise and networks for greater impact on the city.',
      icon: 'handshake',
    },
    {
      title: 'Community engagement',
      text: 'Every voice is heard, fostering a sense of belonging and collective ownership.',
      icon: 'megaphone',
    },
  ],
  founderName: 'Mayank Agarwal',
  founderRole: 'Founder',
  founderPhoto: '',
  founderStory: [
    'After years of running his agency in corporate environments, Mayank recognized the urgent need to prioritize collective conscience, sustainability and environmental stewardship. He decided to take a bold step by making Earth itself his client.',
    'With this vision in mind, he founded Give Back to Gurugram, a platform dedicated to collective action for the betterment of the community, the city and, eventually, the Earth. Before that he established Geek Creative Agency.',
    'He has worked with the Government of Gurugram to raise awareness about the city’s new name and about cybercrime through a series of events and drives, in association with companies like ICICI, Paytm and Vivo.',
  ],
  team: [
    { name: 'Mayank Agarwal', role: 'Director', photo: '' },
    { name: 'Anchal', role: 'HR', photo: '' },
    { name: 'Roma', role: 'Designer', photo: '' },
  ],
  questions: [
    {
      question: 'Who can join?',
      answer:
        'Anyone who lives, works or studies in Gurugram: a resident, an RWA, a school, a company or an NGO.',
    },
    {
      question: 'Do I need experience?',
      answer: 'No. Choose a problem that bothers you and we will show you a first step nearby.',
    },
    {
      question: 'How do companies take part?',
      answer:
        'Through CSR support, staff time or expertise on one local project. The partner page for corporates explains what you give, what you get and the five steps.',
    },
    {
      question: 'Can my school start a chapter?',
      answer:
        'Yes. Youth Action Clubs are run by students and guided by a teacher. Write to us with your school’s name and we will plan the first meeting.',
    },
    {
      question: 'I lost money to an online scam. What now?',
      answer:
        'Call 1930 at once, or report at cybercrime.gov.in. The faster you report, the better the chance of stopping the transfer.',
    },
  ],
};

export const gurugramPage = {
  introTitle: 'A quiet village that became an urban engine',
  intro: [
    'Once a quiet village gifted to Guru Dronacharya in the Mahabharata era, Gurugram, formerly Gurgaon, has transformed into one of India’s most powerful urban engines. Its name reflects its roots (Guru-gram, or “village of the teacher”), but its skyline tells the story of an ambitious 21st-century city.',
    'Yet Gurugram isn’t just a business district. From the sacred Sheetla Mata Mandir and the ancient Bisar Akhara to age-old water bodies and surviving portions of the Aravalli ridge, its geography fuses the sacred with the strategic.',
  ],
  facts: [
    { value: '732 sq km', label: 'area' },
    { value: '2,500+', label: 'companies' },
    { value: '543', label: 'parks' },
    { value: '50+', label: 'urban villages' },
  ],
  chapters: [
    {
      title: 'How the city moves',
      image: '/images/site/city-street.jpg',
      text: 'Two new metro lines were approved, connecting 24+ major zones including Old Gurugram, Sector 23, Palam Vihar and Cyber City. The Rapid Metro spans 11.7 km and connects directly with the Delhi Metro Yellow Line. NH-48, Dwarka Expressway and Golf Course Road carry most of the traffic, and jams on the Delhi–Gurugram Expressway can pass two hours at peak time.',
      points: [
        'Over 60 stretches reported potholes and damaged surfaces in early 2025',
        'Only 12–15% of residents regularly use public transport',
        '12,000+ electric vehicles, with fewer than 150 public charging stations',
      ],
    },
    {
      title: 'Gurugram at work',
      image: '/images/site/city-offices.jpg',
      text: 'Cyber City and Udyog Vihar continue to expand, Golf Course Road has emerged as a top destination for global banking and real estate, and Sector 44, Sohna Road and MG Road have become co-working hotspots for freelancers, creators and founders.',
      points: [
        '500+ tech start-ups registered across sectors',
        '20% of India’s warehousing activity, thanks to its logistics corridors',
        '27.5% women in the workforce, up from 22% in 2021',
      ],
    },
    {
      title: 'A smarter city',
      image: '/images/site/city-towers.jpg',
      text: 'The Integrated Command & Control Centre, built in 2023, handles live traffic feeds, emergency response, waste tracking and grievance redressal. More than 500 public locations are under CCTV surveillance.',
      points: [
        '28,000+ complaints processed by the MCG grievance app in 2024',
        '78% redressal rate on those complaints',
        'Smart parking in Cyber Hub, Sector 29 and HUDA City Centre',
      ],
    },
    {
      title: 'The people',
      image: '/images/site/community.jpg',
      text: 'People from over 25 states call Gurugram home. Coders, founders, artists and entrepreneurs live alongside traditional Haryanvi communities, in one of India’s most cosmopolitan cities.',
      points: [
        '62% of the workforce is under 40',
        '88.5% literacy rate (2025 estimate)',
        '100+ religious and cultural centres',
      ],
    },
  ],
  didYouKnow: [
    {
      title: 'Birthplace of Guru Dronacharya’s ashram',
      image: '/images/site/city-ashram.jpg',
      text: 'Gurugram literally translates to “village of the guru”. The royal teacher of the Pandavas and Kauravas is said to have had his ashram here.',
    },
    {
      title: 'India’s first privately run metro',
      image: '/images/site/rapid-metro.jpg',
      text: 'The Rapid Metro connects Cyber City to Golf Course Road and links with the Delhi Metro.',
    },
    {
      title: 'Over 250 bird species at Sultanpur',
      image: '/images/site/sultanpur-birds.jpg',
      text: 'Just 15 km from the city, the sanctuary attracts flamingos, pelicans and storks each winter.',
    },
    {
      title: 'Over 1,000 high-rises, and counting',
      image: '/images/site/city-towers.jpg',
      text: 'Since the early 2000s, Gurugram has grown into India’s second tallest skyline after Mumbai.',
    },
    {
      title: 'Built on dry land, now flooded every year',
      image: '/images/problems/water-2.jpg',
      text: 'Urban sprawl, vanishing water bodies and poor drainage have made waterlogging an annual crisis.',
    },
    {
      title: 'A cycle track network in the making',
      image: '/images/site/green-city.jpg',
      text: 'Gurugram is rolling out over 100 km of dedicated cycle tracks to cut pollution and ease short trips.',
    },
  ],
};

export const involvePage = {
  ways: [
    {
      title: 'Volunteer',
      text: 'A few hours at a drive, survey or session.',
      icon: 'hand-heart',
      href: '#write',
      linkLabel: 'Write to us',
    },
    {
      title: 'Become a partner',
      text: 'Bring your company, school or NGO.',
      icon: 'handshake',
      href: '/partners',
    },
    {
      title: 'Register your neighbourhood',
      text: 'Turn a local problem into a funded project.',
      icon: 'house',
      href: '/register-neighbourhood',
    },
    {
      title: 'Suggest a solution',
      text: 'You have seen something work. Share it.',
      icon: 'sparkles',
      href: '#write',
      linkLabel: 'Write to us',
    },
    {
      title: 'Host an event',
      text: 'Offer a school, office or park. We help you plan.',
      icon: 'calendar',
      href: '/events#host',
    },
    { title: 'Donate', text: 'Fund one fix and follow it.', icon: 'piggy-bank', href: '/donate' },
  ],
  donationUses: [
    { title: 'Recharge wells', text: 'Rain goes back into the ground.', icon: 'droplets' },
    { title: 'Saplings and care', text: 'Trees that are watched after planting.', icon: 'sprout' },
    {
      title: 'Cyber sessions',
      text: 'Trainers and kits for schools and RWAs.',
      icon: 'shield-check',
    },
  ],
  donationPoints: ['You choose the problem', 'An update when the project moves'],
  eventPhotos: [
    { image: '/images/problems/education-hero.jpg' },
    { image: '/images/problems/clean-hero.jpg' },
    { image: '/images/problems/women-hero.jpg' },
    { image: '/images/problems/united-1.jpg' },
  ],
  youthClubSteps: [
    { title: 'Spot it', text: 'Find a real problem nearby.' },
    { title: 'Verify it', text: 'Check facts on the ground.' },
    { title: 'Report it', text: 'Send it to the right people.' },
    { title: 'Test a fix', text: 'Try one idea in two weeks.' },
    { title: 'Tell the story', text: 'Show what changed, and what did not.' },
  ],
};

export const neighbourhoodPage = {
  types: [
    { icon: 'house', title: 'Communities & RWAs' },
    { icon: 'school', title: 'Schools & colleges' },
    { icon: 'building-2', title: 'Corporates & associations' },
    { icon: 'store', title: 'Local bodies & businesses' },
    { icon: 'hand-heart', title: 'NGOs & organisations' },
  ],
  steps: [
    { title: 'Register', text: 'Tell us who you are and one local need.' },
    { title: 'Meet the team', text: 'We visit and listen.' },
    { title: 'Map asks and gives', text: 'What you need, what you can offer.' },
    { title: 'Spot the project', text: 'Choose the idea with the best chance.' },
    { title: 'Write the proposal', text: 'Budget, owner and expected change.' },
    { title: 'Meet partners and funders', text: 'Selected projects are presented.' },
  ],
  needs: [
    'One local contact',
    'At least two group conversations',
    'Clarity on what your area needs',
    'Openness to working together',
  ],
  note: 'Joining does not guarantee funding. We help you shape a strong project and meet the right people.',
};

export const membersPage = {
  howItWorks: [
    { title: 'Sign up', text: 'Choose a problem you care about.' },
    { title: 'Take a task', text: 'Pick one near your sector.' },
    { title: 'Post proof', text: 'Add a photo and place.' },
    { title: 'Earn points', text: 'Our team checks each one.' },
    { title: 'Climb the board', text: 'Top members are recognised monthly.' },
  ],
  groupRules: [
    'Respect everyone',
    'Protect people’s privacy',
    'No sales or spam',
    'Post only what you have checked, with place and date',
  ],
};

export const cityOsPage = {
  seats: [
    {
      name: 'City planning body',
      icon: 'landmark',
      gives: 'Maps, approvals',
      asks: 'Site partners, CSR support',
    },
    {
      name: 'Municipal body',
      icon: 'building-2',
      gives: 'Site access, crews',
      asks: 'Residents who report and watch',
    },
    { name: 'RWA network', icon: 'house', gives: 'Local sites, upkeep', asks: 'Technical audits' },
    {
      name: 'Corporate partners',
      icon: 'briefcase',
      gives: 'Money, tools, volunteers',
      asks: 'Clear reports',
    },
    {
      name: 'Schools & colleges',
      icon: 'school',
      gives: 'Student teams',
      asks: 'Training, safe site visits',
    },
  ],
  samplePlan: [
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
  ],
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
  waysToJoin: [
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
  ],
  gatewayRoles: [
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
  ],
  gatewaySteps: [
    'We check your details',
    'We suggest a mission and a table',
    'You meet the people already working on it',
    'Your part is recorded and visible',
  ],
  pilotSteps: [
    { title: 'Challenge', text: 'The city names a need' },
    { title: 'Match', text: 'Your solution is reviewed' },
    { title: 'Site', text: 'A ward or campus says yes' },
    { title: 'Test', text: 'Run it for a fixed time' },
    { title: 'Evidence', text: 'Keep, change or stop' },
  ],
  challenges: [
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
  ],
  trends: [
    {
      problem: 'cyber',
      title: 'Cybercrime complaints in a year',
      fromLabel: '2021',
      fromValue: 11282,
      fromText: '11,282',
      toLabel: '2023',
      toValue: 32755,
      toText: '32,755',
    },
    {
      problem: 'green',
      title: 'Tree and forest cover',
      fromLabel: '2011',
      fromValue: 10.8,
      fromText: '10.8%',
      toLabel: '2023',
      toValue: 6.7,
      toText: '6.7%',
    },
    {
      problem: 'water',
      title: 'Places with minor flooding',
      fromLabel: 'Earlier survey',
      fromValue: 18,
      fromText: '18',
      toLabel: '2025 survey',
      toValue: 50,
      toText: '50',
    },
  ],
};

export const legalPage = {
  privacy: [
    {
      type: 'h',
      text: 'About this policy',
    },
    {
      type: 'p',
      text: 'This Privacy Policy is for informational purposes only and does not constitute legal advice. While Give Back to Gurugram strives to protect user data, we cannot guarantee absolute security due to the inherent risks of digital communication and third-party platforms.',
    },
    {
      type: 'p',
      text: 'By using our website, you acknowledge that you understand and agree to the terms outlined in this policy. We are not responsible for the privacy practices of third-party websites or services linked on our platform.',
    },
    {
      type: 'h',
      text: 'Information We Collect',
    },
    {
      type: 'p',
      text: 'We may collect the following types of information:',
    },
    {
      type: 'li',
      items: [
        'Personal Information: Name, email, phone number, location, organization (if provided when signing up or contacting us)',
        'Usage Data: Pages visited, time spent, referral sources, browser/device details',
        'Volunteer or Partner Data: If you apply to volunteer or partner, we may collect additional information like designation, organization details, or project interests',
      ],
    },
    {
      type: 'h',
      text: 'How We Use Your Information',
    },
    {
      type: 'p',
      text: 'We use your information to:',
    },
    {
      type: 'li',
      items: [
        'Respond to inquiries and partnership requests',
        'Register users for events, campaigns, or community activities',
        'Share project updates, newsletters, or important alerts',
        'Improve website performance and user experience',
        'Comply with legal obligations if required',
      ],
    },
    {
      type: 'h',
      text: 'Cookies and Tracking Technologies',
    },
    {
      type: 'p',
      text: 'We use cookies and similar tools to:',
    },
    {
      type: 'li',
      items: [
        'Monitor website traffic and user behavior',
        'Remember your preferences on return visits',
        'Improve engagement and website security',
      ],
    },
    {
      type: 'p',
      text: 'You can manage cookie preferences through your browser settings.',
    },
    {
      type: 'h',
      text: 'Third-Party Services',
    },
    {
      type: 'p',
      text: 'We may use third-party tools like Google Analytics, Mailchimp, or WhatsApp integrations for analytics and communications. These services may collect data as per their respective privacy policies.',
    },
    {
      type: 'p',
      text: 'We do not sell your personal information to any third parties.',
    },
    {
      type: 'h',
      text: 'Data Security',
    },
    {
      type: 'p',
      text: 'We implement appropriate security measures to protect your data. However, no digital platform is 100% secure, and we cannot guarantee absolute data security.',
    },
    {
      type: 'h',
      text: 'Children’s Privacy',
    },
    {
      type: 'p',
      text: 'Our website is not intended for children under the age of 13. We do not knowingly collect data from minors. If you believe a child has provided us with information, please contact us immediately.',
    },
    {
      type: 'h',
      text: 'Your Rights',
    },
    {
      type: 'p',
      text: 'You may:',
    },
    {
      type: 'li',
      items: [
        'Request access to the data we hold about you',
        'Ask us to correct, update, or delete your personal data',
        'Opt out of newsletters or communication at any time',
      ],
    },
    {
      type: 'p',
      text: 'To make a request, contact us at: seal@givebacktogurugram.com',
    },
    {
      type: 'h',
      text: 'Changes to This Privacy Policy',
    },
    {
      type: 'p',
      text: 'We may update this Privacy Policy occasionally. When we do, we will revise the “Effective Date” at the top. We encourage you to review this page regularly.',
    },
    {
      type: 'h',
      text: 'Contact Us',
    },
    {
      type: 'p',
      text: 'If you have questions about this policy or your personal data, please email us at seal@givebacktogurugram.com',
    },
  ],
  terms: [],
};
