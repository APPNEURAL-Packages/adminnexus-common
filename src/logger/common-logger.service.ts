import { Injectable, LoggerService } from '@nestjs/common';

@Injectable()
export class CommonLoggerService implements LoggerService {
  log(message: any, context?: string) {
    console.log(this.format('LOG', message, context));
  }

  error(message: any, trace?: string, context?: string) {
    console.error(this.format('ERROR', message, context), trace);
  }

  warn(message: any, context?: string) {
    console.warn(this.format('WARN', message, context));
  }

  debug(message: any, context?: string) {
    console.debug(this.format('DEBUG', message, context));
  }

  verbose(message: any, context?: string) {
    console.debug(this.format('VERBOSE', message, context));
  }

  private format(level: string, message: any, context?: string): string {
    const ts = new Date().toISOString();
    const ctx = context ? `[${context}]` : '';
    const payload = typeof message === 'string' ? message : JSON.stringify(message);
    return `${ts} [${level}]${ctx} ${payload}`;
  }
}
