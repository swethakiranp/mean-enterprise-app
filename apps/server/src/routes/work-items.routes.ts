import { Router, type Request, type Response } from 'express';
import { isValidObjectId } from 'mongoose';
import { createWorkItemSchema, updateWorkItemSchema } from '@mean-enterprise/shared';
import { WorkItemModel, toWorkItemDto } from '../models/work-item.model.js';

export const workItemsRouter = Router();

workItemsRouter.get('/', async (_req: Request, res: Response) => {
  try {
    const items = await WorkItemModel.find().sort({ createdAt: -1 }).exec();
    res.json(items.map(toWorkItemDto));
  } catch (err) {
    console.error('GET /api/work-items error:', err);
    res.status(500).json({ message: 'Failed to fetch work items' });
  }
});

workItemsRouter.post('/', async (req: Request, res: Response) => {
  const parsed = createWorkItemSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      message: 'Validation failed',
      errors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const created = await WorkItemModel.create(parsed.data);
    res.status(201).json(toWorkItemDto(created));
  } catch (err) {
    console.error('POST /api/work-items error:', err);
    res.status(500).json({ message: 'Failed to create work item' });
  }
});

workItemsRouter.patch('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    res.status(400).json({ message: 'Invalid work item ID' });
    return;
  }

  const parsed = updateWorkItemSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      message: 'Validation failed',
      errors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  try {
    const updated = await WorkItemModel.findByIdAndUpdate(id, parsed.data, {
      new: true,
      runValidators: true,
    }).exec();

    if (!updated) {
      res.status(404).json({ message: 'Work item not found' });
      return;
    }

    res.json(toWorkItemDto(updated));
  } catch (err) {
    console.error('PATCH /api/work-items/:id error:', err);
    res.status(500).json({ message: 'Failed to update work item' });
  }
});

workItemsRouter.delete('/:id', async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    res.status(400).json({ message: 'Invalid work item ID' });
    return;
  }

  try {
    const deleted = await WorkItemModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      res.status(404).json({ message: 'Work item not found' });
      return;
    }

    res.status(204).send();
  } catch (err) {
    console.error('DELETE /api/work-items/:id error:', err);
    res.status(500).json({ message: 'Failed to delete work item' });
  }
});
