import { ApiProperty } from '@nestjs/swagger';

export class ErrorResponseDto {
  @ApiProperty({ description: 'Indicates request failed', example: false })
  success = false;

  @ApiProperty({ description: 'HTTP status code', example: 400 })
  statusCode!: number;

  @ApiProperty({ description: 'Human readable error message', example: 'Validation failed.' })
  message!: string;

  @ApiProperty({ description: 'Machine friendly error code', example: 'VALIDATION_ERROR' })
  errorCode!: string;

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
}
