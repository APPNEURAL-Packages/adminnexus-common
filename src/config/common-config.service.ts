import { Injectable } from '@nestjs/common';

export interface CommonConfig {
  nodeEnv: string;
  serviceName: string;
  kafkaBrokers: string[];
}

@Injectable()
export class CommonConfigService {
  private readonly config: CommonConfig;

  constructor() {
    this.config = {
      nodeEnv: process.env.NODE_ENV || 'development',
      serviceName: process.env.SERVICE_NAME || 'unknown-service',
      kafkaBrokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
    };
  }

  get<T extends keyof CommonConfig>(key: T): CommonConfig[T] {
    return this.config[key];
  }

  all(): CommonConfig {
    return this.config;
  }
}
