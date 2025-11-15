import { ApiProperty } from '@nestjs/swagger';

export class PaginationDto {
  @ApiProperty({ description: 'Number of items per page', example: 25 })
  limit = 25;

  @ApiProperty({ description: 'Number of items to skip', example: 0 })
  offset = 0;

  @ApiProperty({ description: 'Sort direction for createdAt', example: 'DESC' })
  sort: 'ASC' | 'DESC' = 'DESC';
}
