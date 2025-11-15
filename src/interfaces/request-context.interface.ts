import { TenantContext } from './tenant-context.interface';

export interface RequestContext extends TenantContext {
  requestId: string;
  actorId?: string;
  ip?: string;
  userAgent?: string;
}
