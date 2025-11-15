import { CredentialType } from '../enums/credential-type.enum';

export interface Credential {
  id: string;
  type: CredentialType;
  value: string;
  isActive: boolean;
  createdAt: string;
}
