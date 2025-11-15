import { AsyncLocalStorage } from 'async_hooks';
import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { RequestContext } from '../interfaces/request-context.interface';

@Injectable()
export class RequestContextService {
  private readonly storage = new AsyncLocalStorage<RequestContext>();

  run(callback: () => Promise<unknown> | unknown, context: Partial<RequestContext>) {
    const payload: RequestContext = {
      requestId: context.requestId ?? randomUUID(),
      correlationId: context.correlationId ?? context.requestId ?? randomUUID(),
      tenantId: context.tenantId ?? 'unknown',
      userId: context.userId,
      roles: context.roles ?? [],
      permissions: context.permissions ?? [],
      ipAddress: context.ipAddress,
      path: context.path,
      method: context.method,
      locale: context.locale,
    };
    return this.storage.run(payload, callback);
  }

  get(): RequestContext | undefined {
    return this.storage.getStore();
  }

  getTenantId(): string | undefined {
    return this.get()?.tenantId;
  }

  getCorrelationId(): string | undefined {
    return this.get()?.correlationId;
  }
}
