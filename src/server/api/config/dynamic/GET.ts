import type { Request, Response } from 'express';

export default function handler(_req: Request, res: Response) {
  const environmentId = process.env.DYNAMIC_ENVIRONMENT_ID;
  if (!environmentId) {
    return res.status(500).json({ error: 'DYNAMIC_ENVIRONMENT_ID not configured' });
  }
  // This is a public-facing ID (not a secret key) — safe to expose to the client
  res.json({ environmentId });
}
