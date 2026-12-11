import express from 'express';
import cors from 'cors';
import { healthRouter } from './routes/health.route';
import { workItemsRouter } from './routes/work-items.routes';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use('/api/work-items', workItemsRouter);

  return app;
}
