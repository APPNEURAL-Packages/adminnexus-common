import { TenantContext } from './tenant-context.interface';

export interface RequestContext extends TenantContext {
  requestId: string;
  correlationId?: string;
  actorId?: string;
  userId?: string;
  roles?: string[];
  permissions?: string[];
  ipAddress?: string;
  ip?: string;
  userAgent?: string;
  path?: string;
  method?: string;
  locale?: string;
}
