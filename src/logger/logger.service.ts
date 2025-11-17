import { RequestContextService } from './../providers/request-context.service';
import { Injectable, Logger, LoggerService as NestLoggerService } from '@nestjs/common';

@Injectable()
export class LoggerService implements NestLoggerService {
  private readonly logger = new Logger('AdminNexus');

  constructor(private readonly context: RequestContextService) {}

  log(message: any, context?: string) {
    this.logger.log(this.format(message), context);
  }

  error(message: any, trace?: string | Record<string, unknown>, context?: string) {
    if (typeof trace === 'object') {
      this.logger.error(this.format({ message, ...trace }), undefined, context);
    } else {
      this.logger.error(this.format(message), trace, context);
    }
  }

  warn(message: any, context?: string) {
    this.logger.warn(this.format(message), context);
  }

  debug(message: any, context?: string) {
    this.logger.debug(this.format(message), context);
  }

  verbose(message: any, context?: string) {
    this.logger.verbose(this.format(message), context);
  }

  private format(message: any): string {
    const correlationId = this.context.getCorrelationId();
    if (typeof message === 'string') {
      return correlationId ? `[${correlationId}] ${message}` : message;
    }
    return JSON.stringify({
      correlationId,
      ...message,
    });
  }
}
