import { Schema } from 'mongoose';
import { createBaseSchema } from './base.schema';

/**
 * Standard tenant-aware, auditable schema:
 *  - tenantId (required)
 *  - orgId (optional)
 *  - createdAt, updatedAt (from base)
 *  - deletedAt (soft delete)
 */
export const createTenantAuditableSchema = (
  extraDefinition: Record<string, any>,
): Schema => {
  const baseDefinition: Record<string, any> = {
    tenantId: {
      type: String,
      required: true,
      index: true,
    },
    orgId: {
      type: String,
      required: false,
      index: true,
    },
    createdBy: {
      type: String,
      required: false,
    },
    updatedBy: {
      type: String,
      required: false,
    },
  };

  return createBaseSchema({
    ...baseDefinition,
    ...extraDefinition,
  });
};
