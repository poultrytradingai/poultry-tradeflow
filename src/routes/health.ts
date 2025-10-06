import { Router } from 'express';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.json({ status: 'ok', uptimeMs: Math.round(process.uptime() * 1000) });
});
