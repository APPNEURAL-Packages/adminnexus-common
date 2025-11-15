import { Prop } from '@nestjs/mongoose';

export class AuditSchema {
  @Prop()
  createdBy?: string;

  @Prop()
  updatedBy?: string;

  @Prop()
  correlationId?: string;

  @Prop()
  notes?: string;
}
