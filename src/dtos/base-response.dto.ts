export class BaseResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  metadata?: Record<string, unknown>;

  constructor(success: boolean, data?: T, message?: string, metadata?: Record<string, unknown>) {
    this.success = success;
    this.data = data;
    this.message = message;
    this.metadata = metadata;
  }
}
