export const getEnv = (key: string, fallback?: string): string => {
  const value = process.env[key];
  if (value) {
    return value;
  }

  if (typeof fallback === 'undefined') {
    throw new Error(`Missing env var ${key}`);
  }

  return fallback;
};
