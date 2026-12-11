import { Router } from 'express';
import { ApiStatus, HealthResponseDto } from '@mean-enterprise/shared';

export const healthRouter = Router();

healthRouter.get('/health', (_req, res) => {
  const payload: HealthResponseDto = {
    status: ApiStatus.Ok,
    timestamp: new Date().toISOString()
  };
  res.status(200).json(payload);
});
