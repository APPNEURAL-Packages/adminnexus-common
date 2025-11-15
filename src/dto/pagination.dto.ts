import { ApiPropertyOptional } from '@nestjs/swagger';

export class PaginationDto {
  @ApiPropertyOptional({ description: 'Page number (1-indexed)', example: 1, default: 1 })
  page = 1;

  @ApiPropertyOptional({ description: 'Results per page', example: 20, default: 20 })
  limit = 20;

  @ApiPropertyOptional({ description: 'Free text search across the entity', example: 'alice' })
  search?: string;

  constructor(partial?: Partial<PaginationDto>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
