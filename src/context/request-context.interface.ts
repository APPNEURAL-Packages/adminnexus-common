export interface RequestContext {
  requestId: string;
  tenantId: string;
  userId?: string;
  roles?: string[];
  permissions?: string[];
  ipAddress?: string;
  path?: string;
  method?: string;
  correlationId?: string;
  locale?: string;
}
