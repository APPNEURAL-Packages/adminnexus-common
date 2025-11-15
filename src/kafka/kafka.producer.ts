import { Inject, Injectable, OnModuleDestroy } from '@nestjs/common';
import { Kafka, Producer } from 'kafkajs';
import { KafkaConfig, KAFKA_CONFIG } from './kafka.config';
import { KafkaBaseEvent } from './kafka-base.event';

@Injectable()
export class KafkaProducer implements OnModuleDestroy {
  private producer: Producer;
  private isConnected = false;

  constructor(@Inject(KAFKA_CONFIG) private readonly config: KafkaConfig) {
    const kafka = new Kafka({
      clientId: config.clientId,
      brokers: config.brokers,
      ssl: config.ssl,
      sasl: config.sasl,
    });

    this.producer = kafka.producer();
  }

  private async ensureConnection(): Promise<void> {
    if (!this.isConnected) {
      await this.producer.connect();
      this.isConnected = true;
    }
  }

  async send<T>(event: KafkaBaseEvent<T>): Promise<void> {
    await this.ensureConnection();

    await this.producer.send({
      topic: event.topic,
      messages: [
        {
          key: event.tenantId || event.orgId,
          value: JSON.stringify(event),
        },
      ],
    });
  }

  async onModuleDestroy(): Promise<void> {
    if (this.isConnected) {
      await this.producer.disconnect();
      this.isConnected = false;
    }
  }
}
