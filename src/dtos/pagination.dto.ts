import { ApiProperty } from '@nestjs/swagger';

export class PaginationDto {
  @ApiProperty({
    description: 'Page number to retrieve',
    example: 1,
    default: 1,
  })
  page: number = 1;

  @ApiProperty({
    description: 'Number of items per page',
    example: 20,
    default: 20,
  })
  limit: number = 20;

  @ApiProperty({
    description: 'Field name used for sorting the results',
    required: false,
    example: 'createdAt',
  })
  sortBy?: string;

  @ApiProperty({
    description: 'Sort direction for the results',
    required: false,
    enum: ['asc', 'desc'],
    example: 'desc',
  })
  order?: 'asc' | 'desc';

  @ApiProperty({
    description: 'Free-text search term that filters the results',
    required: false,
    example: 'invoice',
  })
  search?: string;

  constructor(data?: Partial<PaginationDto>) {
    if (!data) {
      return;
    }

    Object.assign(this, data);
  }
}
