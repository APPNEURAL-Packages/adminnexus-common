import { LoggerOptions, stdTimeFunctions } from 'pino';

export const loggerConfig: LoggerOptions = {
  level: process.env.LOG_LEVEL || 'info',
  base: undefined,
  timestamp: stdTimeFunctions.isoTime,
};
