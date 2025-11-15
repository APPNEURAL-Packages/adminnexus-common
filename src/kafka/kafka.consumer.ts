import { Inject, Injectable, OnModuleDestroy } from '@nestjs/common';
import { Kafka, Consumer } from 'kafkajs';
import { KafkaConfig, KAFKA_CONFIG } from './kafka.config';
import { KafkaBaseEvent } from './kafka-base.event';

@Injectable()
export class KafkaConsumer implements OnModuleDestroy {
  private consumer: Consumer;
  private isConnected = false;

  constructor(@Inject(KAFKA_CONFIG) private readonly config: KafkaConfig) {
    const kafka = new Kafka({
      clientId: config.clientId,
      brokers: config.brokers,
      ssl: config.ssl,
      sasl: config.sasl,
    });

    this.consumer = kafka.consumer({ groupId: `${config.clientId}-group` });
  }

  private async ensureConnection(): Promise<void> {
    if (!this.isConnected) {
      await this.consumer.connect();
      this.isConnected = true;
    }
  }

  async consume<T>(topics: string[], handler: (event: KafkaBaseEvent<T>) => Promise<void>) {
    await this.ensureConnection();

    for (const topic of topics) {
      await this.consumer.subscribe({ topic, fromBeginning: false });
    }

    await this.consumer.run({
      eachMessage: async ({ message, topic }) => {
        if (!message.value) {
          return;
        }

        const payload = JSON.parse(message.value.toString()) as KafkaBaseEvent<T>;
        await handler({ ...payload, topic });
      },
    });
  }

  async onModuleDestroy(): Promise<void> {
    if (this.isConnected) {
      await this.consumer.disconnect();
      this.isConnected = false;
    }
  }
}
