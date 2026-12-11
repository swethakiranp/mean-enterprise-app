import { z } from 'zod';

export enum WorkItemStatus {
  Todo = 'TODO',
  InProgress = 'IN_PROGRESS',
  Done = 'DONE',
}

export enum WorkItemPriority {
  Low = 'LOW',
  Medium = 'MEDIUM',
  High = 'HIGH',
}

export const createWorkItemSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(160),
  description: z.string().trim().max(2000).optional().default(''),
  status: z.nativeEnum(WorkItemStatus).optional().default(WorkItemStatus.Todo),
  priority: z.nativeEnum(WorkItemPriority).optional().default(WorkItemPriority.Medium),
});

export const updateWorkItemSchema = createWorkItemSchema.partial();

export type CreateWorkItemDto = z.infer<typeof createWorkItemSchema>;
export type UpdateWorkItemDto = z.infer<typeof updateWorkItemSchema>;

export interface WorkItemDto {
  id: string;
  title: string;
  description: string;
  status: WorkItemStatus;
  priority: WorkItemPriority;
  createdAt: string;
  updatedAt: string;
}
