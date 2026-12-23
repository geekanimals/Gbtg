import { problemById } from '@/data/problems';

export function categoryName(category) {
  return category === 'general' ? 'General' : problemById[category].shortName;
}
