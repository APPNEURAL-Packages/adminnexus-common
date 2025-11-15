import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ collection: 'identities', timestamps: true })
export class Identity extends Document {
  @Prop({ required: true, unique: true })
  userId!: string;

  @Prop({ required: true })
  primaryEmail!: string;

  @Prop()
  primaryPhone?: string;
}

export const IdentitySchema = SchemaFactory.createForClass(Identity);
