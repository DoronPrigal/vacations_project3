import { Router } from 'express';
import { pool } from '../index';
import { authMiddleware, adminMiddleware } from '../authMiddleware';

const router = Router();

// GET /api/reports/likes
router.get('/likes', authMiddleware, adminMiddleware, async (req, res) => {
  const [rows] = await pool.query(
    `SELECT v.destination, COUNT(l.userId) as likesCount
     FROM vacations v
     LEFT JOIN likes l ON v.id = l.vacationId
     GROUP BY v.id, v.destination
     ORDER BY v.destination ASC`
  );
  res.json(rows);
});

// GET /api/reports/likes/csv
router.get('/likes/csv', authMiddleware, adminMiddleware, async (req, res) => {
  const [rows] = await pool.query(
    `SELECT v.destination, COUNT(l.userId) as likesCount
     FROM vacations v
     LEFT JOIN likes l ON v.id = l.vacationId
     GROUP BY v.id, v.destination
     ORDER BY v.destination ASC`
  );

  const lines = ['Destination,Likes'];
  for (const row of rows as any[]) {
    lines.push(`"${row.destination}",${row.likesCount}`);
  }

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="likes-report.csv"');
  res.send(lines.join('\n'));
});

export default router;
