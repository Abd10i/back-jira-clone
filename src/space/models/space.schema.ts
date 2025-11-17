import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Space extends Document {
  @Prop({ required: true })
  name: string;

  @Prop()
  description?: string;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  manager?: string;

  // Who created this space (admin or manager)
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: string;
}

export const SpaceSchema = SchemaFactory.createForClass(Space);
