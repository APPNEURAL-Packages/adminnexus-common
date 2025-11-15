import { Document, Model } from 'mongoose';

export class MongoBaseRepository<T extends Document> {
  constructor(protected readonly model: Model<T>) {}

  async create(data: Partial<T & Document>): Promise<T> {
    return this.model.create(data);
  }

  async findById(id: string): Promise<T | null> {
    return this.model.findById(id).lean();
  }

  async update(id: string, data: Partial<T & Document>): Promise<T | null> {
    return this.model.findByIdAndUpdate(id, data, { new: true }).lean();
  }

  async softDelete(id: string): Promise<T | null> {
    return this.model.findByIdAndUpdate(id, { isDeleted: true }, { new: true }).lean();
  }
}
