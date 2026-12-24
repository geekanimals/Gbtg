import mongoose from 'mongoose';
import { PROBLEM_IDS, ROLES } from '../config/constants.js';
import { options } from './toJson.js';

export const ORGANISATION_STATUSES = ['none', 'pending', 'verified', 'returned'];

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, default: '' },
    from: { type: String, default: '' }, // "Residents", "Corporates"...
    area: { type: String, default: '' },
    problems: [{ type: String, enum: PROBLEM_IDS }],
    groups: [{ type: String, enum: PROBLEM_IDS }],
    role: { type: String, enum: ROLES, default: 'member' },
    points: { type: Number, default: 0 }, // copy of the sum in PointEntry
    showOnLeaderboard: { type: Boolean, default: true },
    emailVerified: { type: Boolean, default: false },
    blocked: { type: Boolean, default: false },
    // For members who are not residents: who they speak for. Shown to others once verified.
    organisation: { name: String, title: String, website: String, about: String },
    organisationStatus: { type: String, enum: ORGANISATION_STATUSES, default: 'none', index: true },
    organisationReason: { type: String, default: '' },
    // Both kinds of login lead to the same account. Google members may have no password.
    googleId: { type: String, unique: true, sparse: true, select: false },
    hasPassword: { type: Boolean, default: true },
    passwordHash: { type: String, select: false },
    // Raising this number signs the person out everywhere.
    sessionVersion: { type: Number, default: 0 },
    failedLogins: { type: Number, default: 0, select: false },
    lockedUntil: { type: Date, select: false },
    lastLoginAt: Date,
  },
  options,
);

export const User = mongoose.model('User', schema);

// What the person sees about themselves.
export const toProfile = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  from: user.from,
  area: user.area,
  problems: user.problems,
  groups: user.groups,
  role: user.role,
  points: user.points,
  showOnLeaderboard: user.showOnLeaderboard,
  emailVerified: user.emailVerified,
  hasPassword: user.hasPassword,
  organisation: user.organisationStatus === 'none' ? null : user.organisation,
  organisationStatus: user.organisationStatus,
  organisationReason: user.organisationReason,
  joinedAt: user.createdAt,
});

// Beside the name in groups, but only after the team has checked it.
export const publicOrganisation = (user) =>
  user.organisationStatus === 'verified' ? user.organisation.name : '';

// What others see: "Asha Verma" becomes "Asha V."
export function publicName(name = '') {
  const [first, ...rest] = name.trim().split(/\s+/);
  const last = rest.at(-1);
  return last ? `${first} ${last[0].toUpperCase()}.` : first;
}
