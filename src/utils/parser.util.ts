export const safeParseJson = <T = any>(value: string, fallback?: T): T | undefined => {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

export const toNumber = (value: unknown, fallback = 0): number => {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
};
