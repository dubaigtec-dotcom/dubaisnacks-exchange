import type { Request, Response } from 'express';
import { getSecret } from '#airo/secrets';

export default function handler(_req: Request, res: Response) {
  const projectId = getSecret('WALLETCONNECT_PROJECT_ID');
  if (!projectId) {
    return res.status(500).json({ error: 'WALLETCONNECT_PROJECT_ID not configured' });
  }
  res.json({ projectId });
}
