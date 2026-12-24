import mongoose from 'mongoose';
import { DEFAULT_BADGES, FIRST_LEVEL } from '../config/constants.js';

// A single document with the values that the admin can change in Settings.
const schema = new mongoose.Schema(
  {
    _id: { type: String, default: 'site' },
    cityScore: { type: Number, default: null },
    cityScoreNote: { type: String, default: '' },
    checkComments: { type: Boolean, default: true }, // read comments before others see them
    filledLists: [String], // lists that got their first content, see services/firstContent.js
    firstLevel: { type: String, default: FIRST_LEVEL },
    badges: {
      type: [{ _id: false, name: String, level: String, points: Number }],
      default: () => DEFAULT_BADGES,
    },
  },
  { timestamps: true, versionKey: false },
);

export const Setting = mongoose.model('Setting', schema);

export async function getSettings() {
  const settings = (await Setting.findById('site')) || new Setting();
  // Settings saved before there were levels have none.
  settings.badges.forEach((badge, index) => {
    badge.level ||= DEFAULT_BADGES[index]?.level;
  });
  return settings;
}
