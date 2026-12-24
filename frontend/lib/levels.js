// The level a member has reached. settings: from getSettings() in lib/content.js.
export function levelFor({ badges, firstLevel }, points) {
  return badges.findLast((badge) => points >= badge.points)?.level || firstLevel;
}
export const badgeFor = ({ badges }, points) =>
  badges.findLast((badge) => points >= badge.points)?.name;
