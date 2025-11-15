import { BaseEvent } from '../base-event.interface';
import { UserIdentity } from '../../interfaces/user-identity.interface';

export const IDENTITY_UPDATED_EVENT = 'identity.updated';

export class IdentityUpdatedEvent implements BaseEvent<UserIdentity> {
  eventId: string;
  eventType = IDENTITY_UPDATED_EVENT;
  occurredAt: string;
  tenantId?: string;
  payload: UserIdentity;

  constructor(payload: UserIdentity, tenantId?: string) {
    this.payload = payload;
    this.eventId = payload.id;
    this.occurredAt = new Date().toISOString();
    this.tenantId = tenantId;
  }
}
