export const toIsoString = (date: Date = new Date()) => date.toISOString();

export const addMinutes = (date: Date, minutes: number): Date =>
  new Date(date.getTime() + minutes * 60_000);

export const isOlderThan = (date: Date, minutes: number): boolean =>
  Date.now() - date.getTime() > minutes * 60_000;
