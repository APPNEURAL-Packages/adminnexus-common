import { TenantContext } from './tenant-context.interface';

/**
 * ---------------------------------------------------------
 *  REQUEST CONTEXT
 * ---------------------------------------------------------
 *  Attached to: req.requestContext
 *  Available in:
 *   - Controllers
 *   - Services
 *   - Kafka Consumers
 *   - Event Emitters
 *   - Logger
 *
 *  Purpose:
 *    → Standard, unified metadata for every request
 *    → Tenant + Org scoping
 *    → Request tracking
 *    → Security/audit identity attribution
 *    → Session and user metadata propagation
 * ---------------------------------------------------------
 */

export interface RequestContext extends TenantContext {
  /** Unique request ID (from header or auto-generated) */
  requestId: string;

  /** Authenticated user (actor) who initiated the request */
  actorId?: string;

  /** Optional: Human-readable actor name (for audit logs) */
  actorName?: string;

  /** Optional: Actor roles (RBAC) */
  actorRoles?: string[];

  /** Optional: Permissions propagated from auth-service */
  actorPermissions?: string[];

  /** Device information */
  ip?: string;
  userAgent?: string;

  /** Optional: Session ID (if available via auth) */
  sessionId?: string;

  /** For traceability across distributed microservices */
  correlationId?: string;

  /** Additional metadata (extensible) */
  meta?: Record<string, any>;
}
