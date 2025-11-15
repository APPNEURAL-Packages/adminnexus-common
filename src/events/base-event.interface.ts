export interface BaseEvent<T = unknown> {
  eventId: string;
  eventType: string;
  occurredAt: string;
  tenantId?: string;
  payload: T;
}
