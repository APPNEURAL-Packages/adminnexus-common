import pino from 'pino';
import { loggerConfig } from './pino.config';

export class LoggerService {
  private readonly logger = pino(loggerConfig);

  info(message: string, meta?: unknown) {
    this.logger.info(meta ?? undefined, message);
  }

  error(message: string, meta?: unknown) {
    this.logger.error(meta ?? undefined, message);
  }

  debug(message: string, meta?: unknown) {
    this.logger.debug(meta ?? undefined, message);
  }

  warn(message: string, meta?: unknown) {
    this.logger.warn(meta ?? undefined, message);
  }
}
