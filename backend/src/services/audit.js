import { AuditEntry } from '../models/AuditEntry.js';

export const record = (req, action, target, details = '') =>
  AuditEntry.create({ by: req.staff.name, action, target, details });
