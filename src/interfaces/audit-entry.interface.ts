export interface AuditEntry {
  id: string;
  actorId: string;
  action: string;
  target?: string;
  occurredAt: string;
  metadata?: Record<string, unknown>;
}
