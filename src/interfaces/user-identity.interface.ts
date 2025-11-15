import { UserStatus } from '../enums/user-status.enum';

export interface UserIdentity {
  id: string;
  email: string;
  tenantId: string;
  status: UserStatus;
  roles?: string[];
  metadata?: Record<string, unknown>;
}
