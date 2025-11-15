export const APP_NAME = 'adminnexus-common';

export const APP_ENVIRONMENTS = {
  PRODUCTION: 'production',
  STAGING: 'staging',
  DEVELOPMENT: 'development',
  TEST: 'test',
} as const;

export const DEFAULT_REQUEST_TIMEOUT_MS = 5_000;
export const DEFAULT_PAGE_SIZE = 20;
export const REQUEST_ID_HEADER = 'x-request-id';
export const TENANT_HEADER = 'x-tenant-id';
export const ORG_HEADER = 'x-org-id';
