export interface TenantQueryOptions {
  tenantId: string;
  includeSoftDeleted?: boolean;
  locale?: string;
}

export interface QueryOptions<T> {
  where?: Partial<Record<keyof T, unknown>>;
  relations?: string[];
  order?: Record<string, 'ASC' | 'DESC'>;
  limit?: number;
  offset?: number;
  projection?: (keyof T)[];
}
