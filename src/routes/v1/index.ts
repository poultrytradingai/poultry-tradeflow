import { Router } from 'express';

export const v1Router = Router();

v1Router.get('/ping', (_req, res) => {
  res.json({ message: 'pong' });
});
