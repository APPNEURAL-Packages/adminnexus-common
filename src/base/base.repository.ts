import { DeepPartial } from '../interfaces/types';
import { QueryOptions, TenantQueryOptions } from '../interfaces/query-options.interface';
import { BaseEntity } from './base.entity';

/**
 * Repository contract describing tenant-aware persistence operations.
 * Keeps domain layer free from infrastructure-specific logic.
 */
export abstract class BaseRepository<TEntity extends BaseEntity> {
  protected constructor(public readonly entityName: string) {}

  abstract findById(
    id: string,
    options: TenantQueryOptions,
  ): Promise<TEntity | null>;

  abstract findOne(
    options: QueryOptions<TEntity>,
    tenant: TenantQueryOptions,
  ): Promise<TEntity | null>;

  abstract findMany(
    options: QueryOptions<TEntity>,
    tenant: TenantQueryOptions,
  ): Promise<[TEntity[], number]>;

  abstract create(
    entity: DeepPartial<TEntity>,
    tenant: TenantQueryOptions,
  ): Promise<TEntity>;

  abstract update(
    id: string,
    entity: DeepPartial<TEntity>,
    tenant: TenantQueryOptions,
  ): Promise<TEntity>;

  abstract softDelete(
    id: string,
    tenant: TenantQueryOptions,
  ): Promise<void>;
}
