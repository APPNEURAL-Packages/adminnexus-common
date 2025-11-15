import { CredentialType } from '../enums/credential-type.enum';

export interface Credential {
  id: string;
  userId: string;
  tenantId: string;
  type: CredentialType;
  hash?: string;
  salt?: string;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}
