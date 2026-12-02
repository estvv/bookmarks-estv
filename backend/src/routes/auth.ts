import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';

// Signing in and out is on auth-estv (single sign-on). /me tells the frontend
// who is signed in; without a session it answers 401 with `login`.
const router = Router();

router.get('/me', authMiddleware, (req, res) => {
  const { username, display_name, is_admin } = req.sso!.user!;
  res.json({ success: true, data: { username, display_name, is_admin } });
});

export default router;
