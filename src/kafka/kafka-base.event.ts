export abstract class KafkaBaseEvent<T = any> {
  abstract topic: string;
  timestamp: number = Date.now();
  payload: T;
  tenantId?: string;
  orgId?: string;

  constructor(payload: T) {
    this.payload = payload;
  }
}
