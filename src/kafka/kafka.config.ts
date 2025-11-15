import { KafkaConfig as KafkaJsConfig } from 'kafkajs';

export interface KafkaConfig extends Omit<KafkaJsConfig, 'brokers' | 'clientId'> {
  clientId: string;
  brokers: string[];
}

export const KAFKA_CONFIG = Symbol('KAFKA_CONFIG');
