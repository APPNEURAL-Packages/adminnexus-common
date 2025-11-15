import * as crypto from 'crypto';

export const hashPassword = async (
  password: string,
  salt?: string,
): Promise<{ hash: string; salt: string }> => {
  const usedSalt = salt || crypto.randomBytes(16).toString('hex');
  const hash = crypto
    .pbkdf2Sync(password, usedSalt, 10000, 64, 'sha512')
    .toString('hex');

  return { hash, salt: usedSalt };
};

export const verifyPassword = async (
  password: string,
  hash: string,
  salt: string,
): Promise<boolean> => {
  const { hash: verifyHash } = await hashPassword(password, salt);
  return verifyHash === hash;
};
