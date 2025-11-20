import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Issue extends Document {
  @Prop({ required: true })
  title: string;

  @Prop()
  description: string;

  // Reporter must be an employee
 @Prop({ type: Types.ObjectId, ref: 'Employee', required: true })
reporter: Types.ObjectId;

@Prop({ type: Types.ObjectId, ref: 'Employee' })
assignee: Types.ObjectId;

  // Space remains same
  @Prop({ type: Types.ObjectId, ref: 'Space', required: true })
  project: Types.ObjectId;

 @Prop({
  enum: ['todo', 'in_progress', 'in_review', 'done'],
  default: 'todo'
})
status: string;

  @Prop({ enum: ['low', 'medium', 'high'], default: 'medium' })
  priority: string;
}

export const IssueSchema = SchemaFactory.createForClass(Issue);
