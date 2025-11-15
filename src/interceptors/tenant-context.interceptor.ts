import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { RequestContextService } from '../providers/request-context.service';

@Injectable()
export class TenantContextInterceptor implements NestInterceptor {
  constructor(private readonly contextService: RequestContextService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const http = context.switchToHttp();
    const request = http.getRequest();
    const tenantId = (request.headers['x-tenant-id'] as string) ?? 'unknown';
    const correlationId = request.headers['x-correlation-id'] as string | undefined;
    return this.contextService.run(
      () => next.handle(),
      {
        tenantId,
        userId: request.user?.id,
        roles: request.user?.roles,
        permissions: request.user?.permissions,
        ipAddress: request.ip,
        path: request.url,
        method: request.method,
        requestId: request.id,
        correlationId,
        locale: request.headers['accept-language'],
      },
    ) as Observable<any>;
  }
}
