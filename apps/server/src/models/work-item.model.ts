import { Schema, model, type Document } from 'mongoose';
import {
  WorkItemPriority,
  WorkItemStatus,
  type WorkItemDto,
} from '@mean-enterprise/shared';

export interface WorkItemDocument extends Document {
  title: string;
  description: string;
  status: WorkItemStatus;
  priority: WorkItemPriority;
  createdAt: Date;
  updatedAt: Date;
}

const workItemSchema = new Schema<WorkItemDocument>(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    description: { type: String, default: '', trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: Object.values(WorkItemStatus),
      default: WorkItemStatus.Todo,
    },
    priority: {
      type: String,
      enum: Object.values(WorkItemPriority),
      default: WorkItemPriority.Medium,
    },
  },
  { timestamps: true }
);

export function toWorkItemDto(doc: WorkItemDocument): WorkItemDto {
  return {
    id: doc._id.toString(),
    title: doc.title,
    description: doc.description,
    status: doc.status,
    priority: doc.priority,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}

export const WorkItemModel = model<WorkItemDocument>('WorkItem', workItemSchema);
