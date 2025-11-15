export interface KafkaEvent<T = any> {
  topic: string;
  timestamp: number;
  payload: T;
  tenantId?: string;
  orgId?: string;
  correlationId?: string;
}
