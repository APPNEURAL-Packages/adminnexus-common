import { Prop } from '@nestjs/mongoose';

export class BaseSchema {
  @Prop({ required: true })
  tenantId: string;

  @Prop({ required: true })
  orgId: string;

  @Prop({ default: () => new Date() })
  createdAt: Date;

  @Prop({ default: () => new Date() })
  updatedAt: Date;

  @Prop({ default: false })
  isDeleted: boolean;
}
