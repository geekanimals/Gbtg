import organisations from '@/data/content/organisations.json';

export { organisations };

export const organisationBySlug = Object.fromEntries(organisations.map((o) => [o.slug, o]));

export const organisationTypes = [
  { value: 'government', label: 'Government' },
  { value: 'corporates', label: 'Corporates and banks' },
  { value: 'schools', label: 'Schools and colleges' },
  { value: 'ngos', label: 'NGOs' },
  { value: 'malls', label: 'Malls and leisure' },
  { value: 'real-estate', label: 'Real estate' },
  { value: 'media', label: 'Media and community' },
  { value: 'businesses', label: 'Local businesses' },
];

export const typeLabel = (value) =>
  organisationTypes.find((type) => type.value === value)?.label || value;

export function toListItem({ slug, name, category, logo, summary }) {
  return { slug, name, category, logo, summary };
}
