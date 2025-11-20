import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Employee extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ default: 'employee' })
  role: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user: string;   // <-- IMPORTANT
}

export const EmployeeSchema = SchemaFactory.createForClass(Employee);
