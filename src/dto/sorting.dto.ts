import { ApiPropertyOptional } from '@nestjs/swagger';

export class SortingDto {
  @ApiPropertyOptional({ description: 'Field used to sort the payload', example: 'createdAt' })
  sortBy?: string;

  @ApiPropertyOptional({ description: 'Sort direction', example: 'desc', enum: ['asc', 'desc'] })
  order?: 'asc' | 'desc';

  constructor(partial?: Partial<SortingDto>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
