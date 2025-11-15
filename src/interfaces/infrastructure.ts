export type ConfigValues = Record<string, unknown>;

export interface ConfigRepositoryContract {
  get<T = unknown>(key: string): T | undefined;
  getOrThrow<T = unknown>(key: string): T;
  getAll(): ConfigValues;
}

export interface ConfigServiceContract {
  get<T = unknown>(key: string, defaultValue?: T): T | undefined;
  getOrThrow<T = unknown>(key: string): T;
  snapshot(): ConfigValues;
}

export interface SecretDescriptor {
  key: string;
  value: string;
  provider: string;
  lastRotatedAt?: Date;
}

export interface SecretsRepositoryContract {
  getSecret(key: string): SecretDescriptor | undefined;
  listSecrets(): SecretDescriptor[];
}

export interface SecretsServiceContract {
  resolveSecret(key: string, fallback?: string): string;
  cachedSecrets(): SecretDescriptor[];
}

export interface SchedulerJobDefinition {
  id: string;
  cron: string;
  timezone: string;
  payload?: Record<string, unknown>;
  enabled: boolean;
}

export interface SchedulerRepositoryContract {
  register(job: SchedulerJobDefinition): SchedulerJobDefinition;
  findById(id: string): SchedulerJobDefinition | undefined;
  list(): SchedulerJobDefinition[];
}

export interface SchedulerServiceContract {
  schedule(job: SchedulerJobDefinition): SchedulerJobDefinition;
  getJobs(): SchedulerJobDefinition[];
}

export interface NotificationChannelConfig {
  name: string;
  enabled: boolean;
  retryAttempts: number;
}

export interface NotificationMessage {
  recipients: string[];
  subject: string;
  body: string;
  channel?: string;
  metadata?: Record<string, unknown>;
}

export interface NotificationDispatchResult {
  channel: string;
  accepted: boolean;
  reason?: string;
}

export interface NotificationRepositoryContract {
  listChannels(): NotificationChannelConfig[];
  getChannel(name: string): NotificationChannelConfig | undefined;
}

export interface NotificationServiceContract {
  dispatch(message: NotificationMessage): NotificationDispatchResult;
  availableChannels(): NotificationChannelConfig[];
}

export interface StorageLocationConfig {
  driver: string;
  basePath: string;
  bucket: string;
}

export interface StorageRepositoryContract {
  getLocation(): StorageLocationConfig;
}

export interface StorageServiceContract {
  getLocation(): StorageLocationConfig;
  resolvePath(key: string): string;
}

export interface FileMetadata {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  storedAt: Date;
}

export interface FilePolicyConfig {
  maxBytes: number;
  allowedMimeTypes: string[];
}

export interface FileRepositoryContract {
  getPolicy(): FilePolicyConfig;
  list(): FileMetadata[];
  save(metadata: FileMetadata): FileMetadata;
}

export interface FileServiceContract {
  validateUpload(name: string, size: number, mimeType: string): void;
  register(metadata: Omit<FileMetadata, 'id' | 'storedAt'>): FileMetadata;
  listFiles(): FileMetadata[];
}

export interface EmailProviderConfig {
  provider: string;
  fromAddress: string;
  defaultTemplate: string;
}

export interface EmailMessage {
  to: string[];
  subject: string;
  template?: string;
  payload?: Record<string, unknown>;
  body?: string;
}

export interface EmailRepositoryContract {
  getProviderConfig(): EmailProviderConfig;
}

export interface EmailServiceContract {
  send(message: EmailMessage): { queued: boolean; provider: string };
}

export interface SmsProviderConfig {
  provider: string;
  fromNumber: string;
  rateLimitPerMinute: number;
}

export interface SmsMessage {
  to: string;
  body: string;
}

export interface SmsRepositoryContract {
  getProviderConfig(): SmsProviderConfig;
}

export interface SmsServiceContract {
  send(message: SmsMessage): { accepted: boolean; provider: string };
}

export interface FeatureFlagDefinition {
  key: string;
  enabled: boolean;
  variants?: Record<string, unknown>;
}

export interface FeatureFlagRepositoryContract {
  list(): FeatureFlagDefinition[];
  find(key: string): FeatureFlagDefinition | undefined;
  replace(definitions: FeatureFlagDefinition[]): FeatureFlagDefinition[];
}

export interface FeatureFlagServiceContract {
  isEnabled(key: string): boolean;
  getVariant<T = unknown>(key: string): T | undefined;
  refresh(definitions?: FeatureFlagDefinition[]): FeatureFlagDefinition[];
}

export interface MonitoringMetric {
  name: string;
  value: number;
  tags?: Record<string, string>;
  timestamp?: Date;
}

export interface MonitoringRepositoryContract {
  getProvider(): string;
  record(metric: MonitoringMetric): MonitoringMetric;
  list(): MonitoringMetric[];
}

export interface MonitoringServiceContract {
  emit(metric: MonitoringMetric): MonitoringMetric;
  recentMetrics(): MonitoringMetric[];
}

export interface HealthIndicatorStatus {
  name: string;
  status: 'up' | 'down';
  checkedAt: Date;
  details?: Record<string, unknown>;
}

export interface HealthRepositoryContract {
  getIndicators(): string[];
  getCacheTtl(): number;
  getCached(): HealthIndicatorStatus[] | undefined;
  cache(results: HealthIndicatorStatus[]): void;
}

export interface HealthServiceContract {
  check(): HealthIndicatorStatus[];
}

export interface AdminConsoleEndpoint {
  baseUrl: string;
  apiKey: string;
}

export interface AdminConsoleRepositoryContract {
  getEndpoint(): AdminConsoleEndpoint;
}

export interface AdminConsoleServiceContract {
  buildUrl(path: string): string;
  getAuthHeaders(): Record<string, string>;
}
