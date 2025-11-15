import { UserStatus } from '../enums/user-status.enum';
import { VerificationStatus } from '../enums/verification-status.enum';

export interface UserIdentity {
  id: string;
  tenantId: string;
  orgId?: string;
  primaryEmail?: string;
  primaryPhone?: string;
  username?: string;
  status: UserStatus;
  emailVerificationStatus?: VerificationStatus;
  phoneVerificationStatus?: VerificationStatus;
  createdAt: Date;
  updatedAt: Date;
}
