import { DynamicModule, Global, Module } from '@nestjs/common';
import mongoose from 'mongoose';
import { MongoConfig, MONGO_CONFIG, MONGO_CONNECTION } from './mongo.config';

@Global()
@Module({})
export class MongoModule {
  static forRoot(config: MongoConfig): DynamicModule {
    return {
      module: MongoModule,
      providers: [
        { provide: MONGO_CONFIG, useValue: config },
        {
          provide: MONGO_CONNECTION,
          useFactory: async () => {
            const connection = await mongoose.connect(config.uri, {
              ...config.options,
              dbName: config.dbName,
            });

            return connection.connection;
          },
        },
      ],
      exports: [MONGO_CONNECTION, MONGO_CONFIG],
    };
  }
}
