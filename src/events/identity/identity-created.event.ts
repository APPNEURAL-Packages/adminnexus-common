import { BaseEvent } from '../base-event.interface';
import { UserIdentity } from '../../interfaces/user-identity.interface';

export const IDENTITY_CREATED_EVENT = 'identity.created';

export interface IdentityCreatedEvent extends BaseEvent<{ identity: UserIdentity }> {}
