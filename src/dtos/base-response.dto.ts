import { ApiProperty } from '@nestjs/swagger';

export class BaseResponse<T> {
  @ApiProperty({
    description: 'Indicates whether the request succeeded',
    example: true,
  })
  success: boolean;

  @ApiProperty({
    description: 'Payload returned by the API',
    required: false,
  })
  data?: T;

  @ApiProperty({
    description: 'Human readable message summarizing the response',
    required: false,
    example: 'Request completed successfully',
  })
  message?: string;

  @ApiProperty({
    description: 'Additional metadata provided with the response',
    required: false,
    type: 'object',
    example: { page: 1, limit: 20 },
  })
  metadata?: Record<string, unknown>;

  constructor(success: boolean, data?: T, message?: string, metadata?: Record<string, unknown>) {
    this.success = success;
    this.data = data;
    this.message = message;
    this.metadata = metadata;
  }
}
