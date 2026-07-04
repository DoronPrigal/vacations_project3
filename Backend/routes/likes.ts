import { Router } from 'express';
import { pool } from '../index';
import { authMiddleware } from '../authMiddleware';

const router = Router();

// POST /api/likes/:vacationId
router.post('/:vacationId', authMiddleware, async (req, res) => {
  if (req.user!.role === 'admin') {
    res.status(403).json({ error: 'Admins cannot like vacations' });
    return;
  }

  const userId = req.user!.id;
  const { vacationId } = req.params;

  await pool.query(
    'INSERT IGNORE INTO likes (userId, vacationId) VALUES (?, ?)',
    [userId, vacationId]
  );

  res.status(201).json({ message: 'Liked' });
});

// DELETE /api/likes/:vacationId
router.delete('/:vacationId', authMiddleware, async (req, res) => {
  if (req.user!.role === 'admin') {
    res.status(403).json({ error: 'Admins cannot like vacations' });
    return;
  }

  const userId = req.user!.id;
  const { vacationId } = req.params;

  await pool.query(
    'DELETE FROM likes WHERE userId = ? AND vacationId = ?',
    [userId, vacationId]
  );

  res.json({ message: 'Unliked' });
});

export default router;
