import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { LoggerService } from '../logger/logger.service';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: LoggerService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const now = Date.now();
    const http = context.switchToHttp();
    const request = http.getRequest();
    const { method, url } = request;
    this.logger.log(`Incoming request ${method} ${url}`, LoggingInterceptor.name);
    return next.handle().pipe(
      tap({
        next: () =>
          this.logger.log(
            `Request ${method} ${url} completed in ${Date.now() - now}ms`,
            LoggingInterceptor.name,
          ),
        error: (err) =>
          this.logger.error(
            `Request ${method} ${url} failed in ${Date.now() - now}ms`,
            err instanceof Error ? err.stack : undefined,
            LoggingInterceptor.name,
          ),
      }),
    );
  }
}
