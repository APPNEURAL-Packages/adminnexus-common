import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class CommonLoggerService {
  private readonly logger = new Logger('CommonLogger');

  log(message: string, context?: string) {
    this.logger.log(message, context);
  }

  warn(message: string, context?: string) {
    this.logger.warn(message, context);
  }

  error(message: string, trace?: string, context?: string) {
    this.logger.error(message, trace, context);
  }
}
