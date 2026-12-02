import { Hono } from 'hono';
import type { DB } from './db';

// The legacy items table has no owner or authorization model. Keep all access
// disabled until authenticated, per-user data access and migration are in place.
export function createApp(_db: DB) {
  const app = new Hono();
  app.all('/api/*', c => c.json({ error: 'Workspace data is temporarily unavailable until secure authentication is implemented.' }, 503));
  return app;
}
