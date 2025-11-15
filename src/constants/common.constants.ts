/**
 * ---------------------------------------------------------
 *  COMMON CONSTANTS — AdminNexus IAM Platform
 * ---------------------------------------------------------
 *  Shared across ALL 76 microservices.
 *  Contains:
 *   ✔ Header Names
 *   ✔ Regex Patterns
 *   ✔ Global Keys
 *   ✔ Metadata Field Names
 *   ✔ Event Prefixes
 *   ✔ Base Scopes
 *   ✔ System Identifiers
 * ---------------------------------------------------------
 */

/* -------------------------
 *  HEADER CONSTANTS
 * -------------------------
 */
export const TENANT_HEADER = 'x-tenant-id';
export const ORG_HEADER = 'x-org-id';
export const REQUEST_ID_HEADER = 'x-request-id';
export const ACTOR_ID_HEADER = 'x-actor-id';
export const USER_AGENT_HEADER = 'user-agent';
export const IP_HEADER = 'x-forwarded-for';

/* -------------------------
 *  SYSTEM DEFAULTS
 * -------------------------
 */
export const SYSTEM_USER = 'system';
export const SYSTEM_TENANT = 'system-tenant';
export const SYSTEM_ORG = 'system-org';

/* -------------------------
 *  REQUEST CONTEXT KEYS
 * -------------------------
 *  Attaches to:
 *    req.requestContext = {...}
 */
export const REQUEST_CONTEXT_KEY = 'requestContext';

/* -------------------------
 *  API VERSIONING
 * -------------------------
 *  All services follow same version scheme
 */
export const API_VERSION = 'v1';
export const GLOBAL_PREFIX = `api/${API_VERSION}`;

/* -------------------------
 *  REGEX VALIDATION
 * -------------------------
 */
export const REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^[0-9+\-\s]{7,20}$/,
  USERNAME: /^[a-zA-Z0-9_.-]{3,32}$/,
  OTP: /^[0-9]{4,8}$/,
  PASSWORD_STRONG:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^])[A-Za-z\d@$!%*?&#^]{8,64}$/,
};

/* -------------------------
 *  EVENT PREFIXES
 * -------------------------
 *  Used by Kafka event names
 */
export const EVENT_PREFIX = {
  IDENTITY: 'identity',
  CREDENTIAL: 'credential',
  AUTH: 'auth',
  MFA: 'mfa',
  TOKEN: 'token',
  SESSION: 'session',
  RBAC: 'rbac',
  POLICY: 'policy',
  GROUP: 'group',
  ORG: 'org',
  TENANT: 'tenant',
  AUDIT: 'audit',
};

/* -------------------------
 *  PAGINATION DEFAULTS
 * -------------------------
 */
export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 25;
export const MAX_LIMIT = 200;

/* -------------------------
 *  DATE & TIME CONSTANTS
 * -------------------------
 */
export const DEFAULT_TIMEZONE = 'UTC';
export const TIMESTAMP_FORMAT = 'YYYY-MM-DDTHH:mm:ss.SSSZ';

/* -------------------------
 *  TOKEN CONSTANTS
 * -------------------------
 */
export const ACCESS_TOKEN_EXPIRES_IN = '15m';
export const REFRESH_TOKEN_EXPIRES_IN = '30d';

export const OTP_EXPIRY_MINUTES = 5;
export const MAGIC_LINK_EXPIRY_MINUTES = 10;

/* -------------------------
 *  RBAC DEFAULTS
 * -------------------------
 */
export const RBAC = {
  SUPER_ADMIN: 'super_admin',
  TENANT_ADMIN: 'tenant_admin',
  ORG_ADMIN: 'org_admin',
  USER: 'user',
};

export const PERMISSION = {
  READ: 'read',
  WRITE: 'write',
  UPDATE: 'update',
  DELETE: 'delete',
  MANAGE: 'manage',
};

/* -------------------------
 *  COMMON METADATA FIELDS
 * -------------------------
 */
export const METADATA = {
  CREATED_AT: 'createdAt',
  UPDATED_AT: 'updatedAt',
  DELETED_AT: 'deletedAt',
  VERSION: '__v',
};

/* -------------------------
 *  SECURITY CONSTANTS
 * -------------------------
 */
export const SECURITY = {
  SALT_LENGTH: 16,
  HASH_ITERATIONS: 10000,
  HASH_KEY_LENGTH: 64,
  HASH_ALGO: 'sha512',
};

/* -------------------------
 *  MISC CONSTANTS
 * -------------------------
 */
export const TRUE = 'true';
export const FALSE = 'false';

export const ENABLED = 'ENABLED';
export const DISABLED = 'DISABLED';
