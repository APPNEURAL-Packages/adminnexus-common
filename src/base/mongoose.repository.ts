import { Model, HydratedDocument, FilterQuery, UpdateQuery } from 'mongoose';
import { BaseRepository } from './base.repository';
import { BaseEntity } from './base.entity';
import { QueryOptions, TenantQueryOptions } from '../interfaces/query-options.interface';
import { DeepPartial } from '../interfaces/types';

type DefaultSort = Record<string, 1 | -1>;

export abstract class MongooseTenantRepository<
  TEntity extends BaseEntity,
  TDocument extends HydratedDocument<TEntity> = HydratedDocument<TEntity>,
> extends BaseRepository<TEntity> {
  protected constructor(
    entityName: string,
    protected readonly model: Model<TDocument>,
    private readonly defaultSort?: DefaultSort,
  ) {
    super(entityName);
  }

  async findById(id: string, tenant: TenantQueryOptions): Promise<TEntity | null> {
    const found = await this.model
      .findOne({ _id: id, tenantId: tenant.tenantId })
      .lean<TEntity>()
      .exec();

    return this.attachId(found);
  }

  async findOne(options: QueryOptions<TEntity>, tenant: TenantQueryOptions): Promise<TEntity | null> {
    const found = await this.model
      .findOne(this.buildFilter(options, tenant))
      .lean<TEntity>()
      .exec();

    return this.attachId(found);
  }

  async findMany(
    options: QueryOptions<TEntity>,
    tenant: TenantQueryOptions,
  ): Promise<[TEntity[], number]> {
    const filter = this.buildFilter(options, tenant);
    const query = this.model
      .find(filter)
      .skip(options.offset ?? 0)
      .limit(options.limit ?? 25);

    const sort = options.order ? this.transformSort(options.order) : this.defaultSort;
    if (sort) {
      query.sort(sort);
    }

    const items = await query.lean().exec();
    const total = await this.model.countDocuments(filter).exec();

    return [
      items.map((item) => this.attachId(item as unknown as TEntity) as TEntity),
      total,
    ];
  }

  async create(entity: DeepPartial<TEntity>, tenant: TenantQueryOptions): Promise<TEntity> {
    const created = await this.model.create({ ...entity, tenantId: tenant.tenantId });
    return this.attachId(created.toObject() as TEntity) as TEntity;
  }

  async update(
    id: string,
    entity: DeepPartial<TEntity>,
    tenant: TenantQueryOptions,
  ): Promise<TEntity> {
    const updatePayload = { $set: entity } as UpdateQuery<TDocument>;
    const updated = await this.model
      .findOneAndUpdate({ _id: id, tenantId: tenant.tenantId }, updatePayload, { new: true })
      .lean<TEntity>()
      .exec();

    if (!updated) {
      throw new Error(`${this.entityName} not found`);
    }

    return this.attachId(updated) as TEntity;
  }

  async softDelete(id: string, tenant: TenantQueryOptions): Promise<void> {
    await this.model.deleteOne({ _id: id, tenantId: tenant.tenantId }).exec();
  }

  private attachId(entity: TEntity | null): TEntity | null {
    if (!entity) {
      return null;
    }

    const hydrated = entity as TEntity & { _id?: unknown; id?: unknown };
    if (!hydrated.id && hydrated._id) {
      hydrated.id = `${hydrated._id}` as TEntity['id'];
    }

    return hydrated;
  }

  protected buildFilter(
    options: QueryOptions<TEntity>,
    tenant: TenantQueryOptions,
  ): FilterQuery<TDocument> {
    return {
      tenantId: tenant.tenantId,
      ...(options.where ?? {}),
    } as FilterQuery<TDocument>;
  }

  private transformSort(order: NonNullable<QueryOptions<TEntity>['order']>): DefaultSort {
    return Object.entries(order).reduce<DefaultSort>((acc, [key, direction]) => {
      acc[key] = direction === 'ASC' ? 1 : -1;
      return acc;
    }, {});
  }
}
