import { BaseRepository } from './base.repository';
import { BaseEntity } from './base.entity';
import { TenantQueryOptions } from '../interfaces/query-options.interface';
import { DeepPartial } from '../interfaces/types';
import { NotFoundException, CustomForbiddenException } from '../exceptions';

/**
 * Tenant-aware domain service giving concrete services a safe foundation.
 */
export abstract class BaseService<TEntity extends BaseEntity> {
  protected constructor(protected readonly repository: BaseRepository<TEntity>) {}

  async findByIdOrFail(id: string, tenant: TenantQueryOptions): Promise<TEntity> {
    const entity = await this.repository.findById(id, tenant);
    if (!entity) {
      throw new NotFoundException(`${this.repository.entityName} not found`);
    }
    this.ensureTenantAccess(entity, tenant);
    return entity;
  }

  async list(
    options: Parameters<BaseRepository<TEntity>['findMany']>[0],
    tenant: TenantQueryOptions,
  ): Promise<[TEntity[], number]> {
    return this.repository.findMany(options, tenant);
  }

  async create(
    payload: DeepPartial<TEntity>,
    tenant: TenantQueryOptions,
  ): Promise<TEntity> {
    return this.repository.create(payload, tenant);
  }

  async update(
    id: string,
    payload: DeepPartial<TEntity>,
    tenant: TenantQueryOptions,
  ): Promise<TEntity> {
    await this.findByIdOrFail(id, tenant);
    return this.repository.update(id, payload, tenant);
  }

  async delete(id: string, tenant: TenantQueryOptions): Promise<void> {
    await this.findByIdOrFail(id, tenant);
    await this.repository.softDelete(id, tenant);
  }

  protected ensureTenantAccess(entity: TEntity, tenant: TenantQueryOptions): void {
    if (entity.tenantId !== tenant.tenantId) {
      throw new CustomForbiddenException('Cross-tenant access is not allowed.');
    }
  }
}
