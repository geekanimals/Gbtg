import { z } from 'zod';
import { listQuery } from '../utils/list.js';

// Lists in the admin panel start with what still waits for a check.
export const statusQuery = (statuses) =>
  listQuery.extend({ status: z.enum(statuses).default('pending') });

export const decisionCheck = z
  .object({ approve: z.boolean(), reason: z.string().trim().max(500).default('') })
  .refine((value) => value.approve || value.reason, {
    message: 'Please write a reason',
    path: ['reason'],
  });
