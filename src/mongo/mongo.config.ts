import { ConnectOptions, Mongoose } from 'mongoose';

export interface MongoConfig {
  uri: string;
  dbName?: string;
  options?: ConnectOptions;
}

export const MONGO_CONFIG = Symbol('MONGO_CONFIG');
export const MONGO_CONNECTION = Symbol('MONGO_CONNECTION');
