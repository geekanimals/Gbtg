import { z } from 'zod';
import { PROBLEM_IDS } from '../config/constants.js';

export const email = z
  .string({ error: 'Please add your email' })
  .trim()
  .toLowerCase()
  .max(200)
  .pipe(z.email('Please check the email address'));

export const phone = z
  .string()
  .trim()
  .regex(/^(\+?[\d\s()-]{7,20})?$/, 'Please check the phone number');

export const password = z
  .string({ error: 'Please choose a password' })
  .min(8, 'The password needs at least 8 characters')
  // bcrypt reads only the first 72 bytes
  .refine((text) => Buffer.byteLength(text) <= 72, 'This password is too long');

const name = z
  .string({ error: 'Please add your name' })
  .trim()
  .min(2, 'Please add your name')
  .max(80);
const problems = z.array(z.enum(PROBLEM_IDS)).max(PROBLEM_IDS.length);
const short = z.string().trim().max(120);

export const signupCheck = z.object({
  name,
  email,
  password,
  phone: phone.default(''),
  from: short.default(''),
  area: short.default(''),
  problems: problems.default([]),
});

export const signupKeyCheck = z.object({ key: z.string().min(20).max(60) });
export const signupCodeCheck = signupKeyCheck.extend({
  code: z
    .string({ error: 'Please type the code' })
    .transform((text) => text.replace(/\D/g, ''))
    .pipe(z.string().length(6, 'The code has 6 numbers')),
});

export const loginCheck = z.object({
  email,
  password: z
    .string({ error: 'Please add your password' })
    .min(1, 'Please add your password')
    .max(200),
});

export const profileCheck = z
  .strictObject({
    name,
    phone,
    from: short,
    area: short,
    problems,
    showOnLeaderboard: z.boolean(),
  })
  .partial();

export const organisationCheck = z.object({
  name: z
    .string({ error: 'Please add the name' })
    .trim()
    .min(2, 'Please add the name of the organisation')
    .max(120),
  title: z.string({ error: 'Please add your role' }).trim().min(2, 'Please add your role').max(80),
  website: z
    .union([z.literal(''), z.url({ protocol: /^https?$/ })], {
      error: 'Please use a full address (https://...)',
    })
    .default(''),
  about: z.string().trim().max(1000).default(''),
});

export const passwordChangeCheck = z.object({
  current: z.string().max(200).default(''),
  password,
});
export const emailCheck = z.object({ email });
export const tokenCheck = z.object({ token: z.string().min(20).max(100) });
export const resetCheck = tokenCheck.extend({ password });
export const deleteAccountCheck = z.object({
  password: z.string().max(200).default(''),
  email: z.string().trim().toLowerCase().max(200).default(''),
});
