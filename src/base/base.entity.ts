import { ApiProperty } from '@nestjs/swagger';
import { Prop } from '@nestjs/mongoose';

/**
 * Base domain entity shared across the platform.
 * Provides multi-tenant metadata and auditing primitives.
 */
export abstract class BaseEntity<TId = string> {
  @ApiProperty({
    description: 'Unique identifier of the entity',
    example: '1c8f6f79-9a7c-4d40-9c6e-3f1e6e1c9d4b',
  })
  id!: TId;

  @ApiProperty({
    description: 'Identifier of the tenant the entity belongs to',
    example: 'tenant_123',
  })
  @Prop({ required: true, index: true })
  tenantId!: string;

  @ApiProperty({
    description: 'Date when the entity was created',
    example: '2024-01-01T10:00:00.000Z',
  })
  createdAt!: Date;

  @ApiProperty({
    description: 'Date when the entity was last updated',
    example: '2024-01-02T15:30:00.000Z',
  })
  updatedAt!: Date;

  @ApiProperty({
    description: 'Identifier of the user who created the entity',
    example: 'user_1',
    required: false,
    nullable: true,
  })
  createdBy?: string | null;

  @ApiProperty({
    description: 'Identifier of the user who last updated the entity',
    example: 'user_2',
    required: false,
    nullable: true,
  })
  updatedBy?: string | null;

  constructor(partial?: Partial<BaseEntity<TId>>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
