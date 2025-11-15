import { ApiProperty } from '@nestjs/swagger';

export class AuditDto {
  @ApiProperty({
    description: 'Identifier of the user who created the resource',
    required: false,
    example: 'user_1',
  })
  createdBy?: string;

  @ApiProperty({
    description: 'Identifier of the user who last updated the resource',
    required: false,
    example: 'user_2',
  })
  updatedBy?: string;

  @ApiProperty({
    description: 'Correlation identifier shared across services for this request',
    required: false,
    example: 'corr_abc123',
  })
  correlationId?: string;

  @ApiProperty({
    description: 'Optional audit notes or contextual information',
    required: false,
    example: 'Triggered from batch import flow',
  })
  notes?: string;
}
