import { ApiProperty } from '@nestjs/swagger';

export class ApiResponseDto<T> {
  @ApiProperty({ description: 'Indicates whether the request was successful', example: true })
  success!: boolean;

  @ApiProperty({ description: 'Payload returned by the API', required: false })
  data?: T;

  @ApiProperty({
    description: 'Correlation identifier for tracing',
    example: 'req_c0a80123',
  })
  correlationId!: string;

  @ApiProperty({
    description: 'Request completion timestamp',
    example: '2024-01-01T10:00:00.000Z',
  })
  timestamp!: string;

  constructor(init?: Partial<ApiResponseDto<T>>) {
    Object.assign(this, init);
  }
}
