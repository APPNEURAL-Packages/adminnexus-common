import { ApiProperty } from '@nestjs/swagger';

export class IdDto {
  @ApiProperty({
    description: 'Unique identifier for the resource',
    example: '1c8f6f79-9a7c-4d40-9c6e-3f1e6e1c9d4b',
  })
  id: string;

  constructor(id: string) {
    this.id = id;
  }
}
