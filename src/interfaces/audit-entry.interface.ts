export interface AuditEntry {
  id: string;
  tenantId: string;
  orgId?: string;
  actorId?: string;
  action: string;
  entityType: string;
  entityId: string;
  ip?: string;
  userAgent?: string;
  createdAt: Date;
  metadata?: Record<string, any>;
}
