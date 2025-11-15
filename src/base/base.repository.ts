import { FilterQuery, Model, QueryOptions, UpdateQuery } from 'mongoose';
import { PaginationDto } from '../dto/pagination.dto';
import { SortingDto } from '../dto/sorting.dto';
import {
  DEFAULT_LIMIT,
  DEFAULT_PAGE,
  METADATA,
} from '../constants/common.constants';

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

/**
 * Generic base repository for Mongo/Mongoose
 *  - soft delete (deletedAt)
 *  - pagination
 *  - simple sorting
 */
export class BaseRepository<T> {
  constructor(protected readonly model: Model<T>) {}

  async create(doc: Partial<T>): Promise<T> {
    const created = new this.model(doc);
    return created.save() as any as T;
  }

  async findById(id: string, options: QueryOptions = {}): Promise<T | null> {
    return this.model
      .findOne({
        _id: id,
        [METADATA.DELETED_AT]: null,
      } as FilterQuery<T>)
      .setOptions(options)
      .exec();
  }

  async findOne(
    filter: FilterQuery<T>,
    options: QueryOptions = {},
  ): Promise<T | null> {
    return this.model
      .findOne({
        ...filter,
        [METADATA.DELETED_AT]: null,
      } as FilterQuery<T>)
      .setOptions(options)
      .exec();
  }

  async findMany(
    filter: FilterQuery<T>,
    options: QueryOptions = {},
  ): Promise<T[]> {
    return this.model
      .find({
        ...filter,
        [METADATA.DELETED_AT]: null,
      } as FilterQuery<T>)
      .setOptions(options)
      .exec();
  }

  async updateById(
    id: string,
    update: UpdateQuery<T>,
    options: QueryOptions = { new: true },
  ): Promise<T | null> {
    return this.model
      .findOneAndUpdate(
        { _id: id, [METADATA.DELETED_AT]: null } as FilterQuery<T>,
        update,
        options,
      )
      .exec();
  }

  async softDeleteById(id: string): Promise<T | null> {
    return this.model
      .findOneAndUpdate(
        { _id: id, [METADATA.DELETED_AT]: null } as FilterQuery<T>,
        {
          $set: { [METADATA.DELETED_AT]: new Date() } as any,
        } as unknown as UpdateQuery<T>,
        { new: true },
      )
      .exec();
  }

  async paginate(
    filter: FilterQuery<T>,
    pagination: PaginationDto = {},
    sorting: SortingDto = {},
    options: QueryOptions = {},
  ): Promise<PaginatedResult<T>> {
    const page = pagination.page || DEFAULT_PAGE;
    const limit = pagination.limit || DEFAULT_LIMIT;

    const queryFilter: FilterQuery<T> = {
      ...filter,
      [METADATA.DELETED_AT]: null,
    } as FilterQuery<T>;

    const sort: Record<string, 1 | -1> = {};
    if (sorting.sortBy) {
      sort[sorting.sortBy] = sorting.sortOrder === 'desc' ? -1 : 1;
    } else {
      sort[METADATA.CREATED_AT] = -1;
    }

    const [items, total] = await Promise.all([
      this.model
        .find(queryFilter)
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit)
        .setOptions(options)
        .exec(),
      this.model.countDocuments(queryFilter).exec(),
    ]);

    return {
      items,
      total,
      page,
      limit,
    };
  }
}
