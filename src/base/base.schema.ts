/**
 * Contract all persistence schemas must implement so that infrastructure
 * layers can reason about tenant boundaries and audit metadata.
 */
export interface BaseSchema<TId = string> {
  id: TId;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string | null;
  updatedBy?: string | null;
  version?: number;
}

/**
 * Helper to build schema definitions with sane defaults.
 */
type BaseSchemaWithoutId = Omit<BaseSchema, 'id'>;

export const buildBaseSchema = <T extends Record<string, unknown>>(
  attributes: T,
): T & Record<keyof BaseSchemaWithoutId, unknown> => ({
  ...attributes,
  tenantId: { type: String, index: true, required: true },
  createdAt: { type: Date, default: () => new Date(), required: true },
  updatedAt: { type: Date, default: () => new Date(), required: true },
  createdBy: { type: String, required: false },
  updatedBy: { type: String, required: false },
  version: { type: Number, default: 0 },
});
