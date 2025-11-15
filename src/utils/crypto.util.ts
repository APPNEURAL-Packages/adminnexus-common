import { createHash, randomBytes } from 'crypto';

export const hash = (value: string) =>
  createHash('sha256')
    .update(value)
    .digest('hex');

export const generateSalt = (bytes = 16) => randomBytes(bytes).toString('hex');
