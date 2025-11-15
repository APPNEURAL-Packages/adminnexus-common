import { Schema, SchemaOptions } from 'mongoose';
import { METADATA } from '../constants/common.constants';

const defaultOptions: SchemaOptions = {
  timestamps: {
    createdAt: METADATA.CREATED_AT,
    updatedAt: METADATA.UPDATED_AT,
  },
  versionKey: METADATA.VERSION,
};

/**
 * Creates a standard base schema with timestamps and versioning.
 *
 * Usage:
 *   const IdentitySchema = createBaseSchema(
 *     {
 *       tenantId: { type: String, required: true, index: true },
 *       ...
 *     },
 *   );
 */
export const createBaseSchema = (
  definition: Record<string, any>,
  options: SchemaOptions = {},
): Schema => {
  const schema = new Schema(
    {
      ...definition,
      [METADATA.DELETED_AT]: {
        type: Date,
        default: null,
      },
    },
    {
      ...defaultOptions,
      ...options,
    },
  );

  // Common query helpers
  schema.methods.toJSON = function () {
    const obj = this.toObject();
    // Optionally remove internal fields here if you want
    return obj;
  };

  return schema;
};
