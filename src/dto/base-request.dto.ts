import { ApiPropertyOptional } from '@nestjs/swagger';

export class BaseRequestDto {
  @ApiPropertyOptional({
    description: 'Correlation ID provided by the caller',
    example: 'b5d2c1e6-8f3a-4f4c-9b54-2ed0c1a4f7d2',
  })
  requestId?: string;

  constructor(partial?: Partial<BaseRequestDto>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
