import { DynamicModule, Global, Module } from '@nestjs/common';
import { KafkaConfig, KAFKA_CONFIG } from './kafka.config';
import { KafkaConsumer } from './kafka.consumer';
import { KafkaProducer } from './kafka.producer';

@Global()
@Module({})
export class KafkaModule {
  static forRoot(config: KafkaConfig): DynamicModule {
    return {
      module: KafkaModule,
      providers: [
        { provide: KAFKA_CONFIG, useValue: config },
        KafkaProducer,
        KafkaConsumer,
      ],
      exports: [KafkaProducer, KafkaConsumer],
    };
  }
}
