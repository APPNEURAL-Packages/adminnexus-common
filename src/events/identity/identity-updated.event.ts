import { BaseEvent } from '../base-event.interface';
import { UserIdentity } from '../../interfaces/user-identity.interface';

export const IDENTITY_UPDATED_EVENT = 'identity.updated';

export interface IdentityUpdatedEvent extends BaseEvent<{ identity: UserIdentity }> {}
