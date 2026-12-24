import 'server-only';
import savedArticles from '@/data/content/articles.json';
import savedOrganisations from '@/data/content/organisations.json';
import savedScams from '@/data/content/scams.json';
import { events as savedEvents } from '@/data/events';
import { tasks as savedTasks } from '@/data/members';
import details from '@/data/content/problem-details.json';
import { media as savedMedia } from '@/data/media';
import { guides as savedGuides } from '@/data/guides';
import * as savedPages from '@/data/pages';
import { partnerGroups as savedGroups } from '@/data/partnerGroups';
import { problems } from '@/data/problems';
import { site } from '@/data/site';
import { stories as savedStories } from '@/data/stories';

// Content that the team changes in the admin panel. Pages ask here, never the backend directly.
// The files in data/ are the first version of the same content. They are used while there is no
// backend, so the website also works alone.

const apiUrl = process.env.API_URL;
const isBuilding = process.env.NEXT_PHASE === 'phase-production-build';

let hasWarned = false;

async function read(path, saved) {
  if (!apiUrl) return saved;
  try {
    const response = await fetch(`${apiUrl}/api${path}`, {
      next: { revalidate: 60, tags: ['content'] }, // see lib/refreshWebsite.js
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`answered ${response.status}`);
    return await response.json();
  } catch (error) {
    // On the live website a failed update keeps the last good page, not the old files.
    if (process.env.NODE_ENV === 'production' && !isBuilding) throw error;
    if (!hasWarned)
      console.warn(`Backend not reached (${error.message}). Using the files in data/.`);
    hasWarned = true;
    return saved;
  }
}

const readList = async (name, saved = []) =>
  (await read(`/content/${name}`, { items: saved })).items;

const wordsIn = (blocks) =>
  blocks
    .flatMap((block) => block.items || [block.text])
    .join(' ')
    .split(/\s+/).length;

export async function getArticles() {
  const articles = await readList('articles', savedArticles);
  return articles.map((article) => ({
    ...article,
    date: article.date.slice(0, 10),
    dateLabel: new Date(article.date).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }),
    readTime: `${Math.max(1, Math.round(wordsIn(article.body) / 200))} min`,
  }));
}

export const getEvents = () => readList('events', savedEvents);
export const getStories = () => readList('stories', savedStories);
export const getOrganisations = () => readList('organisations', savedOrganisations);
export const getScams = () => readList('scams', savedScams);
export const getTasks = () => readList('tasks', savedTasks);
export const getCouncilMembers = () => readList('council');
export const getMeetings = () => readList('meetings');
export const getLedger = () => readList('ledger');
export const getNewsletters = () => readList('newsletters');
export const getBusinesses = () => readList('businesses');
export const getGurus = () => readList('gurus');
export const getReports = () => readList('reports');
export const getMedia = () => readList('media', savedMedia);
export const getPartnerGroups = () => readList('partner-groups', savedGroups);

// The heading, text and big photo at the top of a page.
export async function getPageHead(slug) {
  const heads = await readList('page-heads', savedPages.pageHeads);
  return (
    heads.find((head) => head.slug === slug) || savedPages.pageHeads.find((h) => h.slug === slug)
  );
}

// One of the guide pages: volunteer, visit, anthem...
export async function getGuide(slug) {
  const guides = await readList('guides', savedGuides);
  return guides.find((guide) => guide.slug === slug) || savedGuides.find((g) => g.slug === slug);
}

// The other texts of a page: one entry each in the admin panel.
const onePage = (name, saved) => async () => ({ ...saved, ...(await readList(name))[0] });
export const getHomePage = onePage('home-page', savedPages.homePage);
export const getAboutPage = onePage('about-page', savedPages.aboutPage);
export const getGurugramPage = onePage('gurugram-page', savedPages.gurugramPage);
export const getInvolvePage = onePage('involve-page', savedPages.involvePage);
export const getNeighbourhoodPage = onePage('neighbourhood-page', savedPages.neighbourhoodPage);
export const getMembersPage = onePage('members-page', savedPages.membersPage);
export const getCityOsPage = onePage('city-os-page', savedPages.cityOsPage);
export const getLegalPage = onePage('legal-page', savedPages.legalPage);

// Contact details, social links, song and magazine, together with the fixed ones in data/site.js.
export async function getSite() {
  const info = { ...savedPages.siteInfo, ...(await readList('site-info'))[0] };
  return { ...site, ...info, phoneLink: `tel:${info.phone.replace(/[^+\d]/g, '')}` };
}

// The ten problems. Their id, address, icon and colour are fixed in data/problems.js, because the
// whole website is built on them; everything on their pages comes from the admin panel.
export async function getProblems() {
  const changed = await readList('problems');
  return problems.map((problem) => {
    const { detail = [], join = [], sources = [] } = details[problem.id] || {};
    const first = { ...problem, detail, join, sources };
    const item = changed.find((entry) => entry.slug === problem.id);
    if (!item) return first;
    const { slug: _slug, title, summary, isNewCampaign, ...fields } = item;
    return { ...first, ...fields, name: title, problem: summary, isNew: isNewCampaign };
  });
}

const newMission = {
  step: 'Ask',
  tableStatus: 'Forming',
  note: 'The table is not formed yet. We are collecting asks from neighbourhoods and offers from partners.',
  isLead: false,
  score: null,
  members: [],
  plan: [],
};

// { water: { step, tableStatus, note... }, ... }
export async function getMissions() {
  const missions = await readList('missions');
  return Object.fromEntries(
    problems.map(({ id }) => [id, missions.find((mission) => mission.slug === id) || newMission]),
  );
}

const savedProjects = problems
  .filter((problem) => problem.proposal)
  .map((problem) => ({
    slug: problem.slug,
    title: problem.name,
    problem: problem.id,
    summary: problem.tagline,
    image: problem.image,
    status: 'Proposal ready',
    proposal: problem.proposal,
    goals: problem.goals,
    parts: problem.solution,
    budget: null,
    raised: null,
    spending: [],
    updates: [],
  }));
export const getProjects = () => readList('projects', savedProjects);

// Campaigns and solutions that members wrote and the team published.
export const getIdeas = async () => (await read('/ideas', { items: [] })).items;

// The city score, the points for each badge and level, and whether Google login is set up.
export const getSettings = () =>
  read('/settings', {
    cityScore: null,
    cityScoreNote: '',
    badges: [],
    firstLevel: 'Citizen',
    googleLogin: false,
  });
export const getCityStats = () => read('/stats', null);
