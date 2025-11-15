import { ApiProperty } from '@nestjs/swagger';

export class BaseResponseDto<T = unknown> {
  @ApiProperty({ description: 'Indicates whether the API call succeeded', example: true })
  success: boolean;

  @ApiProperty({ description: 'Optional data returned by the request', required: false })
  data?: T;

  @ApiProperty({ description: 'Optional textual response summary', required: false, example: 'Operation completed' })
  message?: string;

  @ApiProperty({ description: 'Standard response metadata', required: false, type: 'object' })
  meta?: Record<string, unknown>;

  constructor(success: boolean, data?: T, message?: string, meta?: Record<string, unknown>) {
    this.success = success;
    this.data = data;
    this.message = message;
    this.meta = meta;
  }
}
