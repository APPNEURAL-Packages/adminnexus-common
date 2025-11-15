import { SetMetadata } from '@nestjs/common';

export const PERMISSIONS_KEY = 'adminnexus_permissions';
export const Permissions = (...permissions: string[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);
