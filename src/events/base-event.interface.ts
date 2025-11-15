export interface BaseEvent<TPayload = any> {
  eventId: string;
  eventType: string;
  occurredAt: string;
  tenantId: string;
  orgId?: string;
  payload: TPayload;
  meta?: Record<string, any>;
}
