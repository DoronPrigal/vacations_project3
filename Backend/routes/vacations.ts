import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { pool } from '../index';
import { authMiddleware, adminMiddleware } from '../authMiddleware';

const router = Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// GET /api/vacations
router.get('/', authMiddleware, async (req, res) => {
  const userId = req.user!.id;
  const page = Math.max(1, Number(req.query.page) || 1);
  const filter = req.query.filter as string | undefined;
  const offset = (page - 1) * 9;

  let whereSQL = '';
  const whereParams: any[] = [];

  if (filter === 'liked') {
    whereSQL = 'WHERE EXISTS (SELECT 1 FROM likes WHERE userId = ? AND vacationId = v.id)';
    whereParams.push(userId);
  } else if (filter === 'active') {
    whereSQL = 'WHERE v.startDate <= CURDATE() AND v.endDate >= CURDATE()';
  } else if (filter === 'notStarted') {
    whereSQL = 'WHERE v.startDate > CURDATE()';
  }

  const [countResult] = await pool.query(
    `SELECT COUNT(*) as total FROM vacations v ${whereSQL}`,
    whereParams
  );
  const total = (countResult as any[])[0].total;

  const [rows] = await pool.query(
    `SELECT v.*,
      COUNT(l.userId) as likesCount,
      MAX(CASE WHEN l.userId = ? THEN 1 ELSE 0 END) as isLiked
     FROM vacations v
     LEFT JOIN likes l ON v.id = l.vacationId
     ${whereSQL}
     GROUP BY v.id
     ORDER BY v.startDate ASC
     LIMIT 9 OFFSET ?`,
    [userId, ...whereParams, offset]
  );

  res.json({ vacations: rows, total, page, totalPages: Math.ceil(total / 9) });
});

// POST /api/vacations (admin only)
router.post('/', authMiddleware, adminMiddleware, upload.single('image'), async (req, res) => {
  const { destination, description, startDate, endDate, price } = req.body;

  if (!destination || !description || !startDate || !endDate || price === undefined) {
    res.status(400).json({ error: 'All fields are required' });
    return;
  }
  if (!req.file) {
    res.status(400).json({ error: 'Image is required' });
    return;
  }

  const priceNum = Number(price);
  if (isNaN(priceNum) || priceNum < 0 || priceNum > 10000) {
    res.status(400).json({ error: 'Price must be between 0 and 10000' });
    return;
  }

  const today = new Date().toISOString().split('T')[0];
  if (startDate < today) {
    res.status(400).json({ error: 'Start date cannot be in the past' });
    return;
  }
  if (endDate < startDate) {
    res.status(400).json({ error: 'End date cannot be before start date' });
    return;
  }

  const [result] = await pool.query(
    'INSERT INTO vacations (destination, description, startDate, endDate, price, imageFileName) VALUES (?, ?, ?, ?, ?, ?)',
    [destination, description, startDate, endDate, priceNum, req.file.filename]
  );

  const insertId = (result as any).insertId;
  const [rows] = await pool.query('SELECT * FROM vacations WHERE id = ?', [insertId]);
  res.status(201).json((rows as any[])[0]);
});

// PUT /api/vacations/:id (admin only)
router.put('/:id', authMiddleware, adminMiddleware, upload.single('image'), async (req, res) => {
  const { id } = req.params;
  const { destination, description, startDate, endDate, price } = req.body;

  if (!destination || !description || !startDate || !endDate || price === undefined) {
    res.status(400).json({ error: 'All fields are required' });
    return;
  }

  const priceNum = Number(price);
  if (isNaN(priceNum) || priceNum < 0 || priceNum > 10000) {
    res.status(400).json({ error: 'Price must be between 0 and 10000' });
    return;
  }
  if (endDate < startDate) {
    res.status(400).json({ error: 'End date cannot be before start date' });
    return;
  }

  const [existing] = await pool.query('SELECT imageFileName FROM vacations WHERE id = ?', [id]);
  if ((existing as any[]).length === 0) {
    res.status(404).json({ error: 'Vacation not found' });
    return;
  }

  const imageFileName = req.file ? req.file.filename : (existing as any[])[0].imageFileName;

  await pool.query(
    'UPDATE vacations SET destination=?, description=?, startDate=?, endDate=?, price=?, imageFileName=? WHERE id=?',
    [destination, description, startDate, endDate, priceNum, imageFileName, id]
  );

  const [rows] = await pool.query('SELECT * FROM vacations WHERE id = ?', [id]);
  res.json((rows as any[])[0]);
});

// GET /api/vacations/:id (for edit form)
router.get('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  const { id } = req.params;
  const [rows] = await pool.query('SELECT * FROM vacations WHERE id = ?', [id]);
  const vacation = (rows as any[])[0];
  if (!vacation) {
    res.status(404).json({ error: 'Vacation not found' });
    return;
  }
  res.json(vacation);
});

// DELETE /api/vacations/:id (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  const { id } = req.params;

  const [existing] = await pool.query('SELECT imageFileName FROM vacations WHERE id = ?', [id]);
  if ((existing as any[]).length === 0) {
    res.status(404).json({ error: 'Vacation not found' });
    return;
  }

  const imageFileName = (existing as any[])[0].imageFileName;
  const imagePath = path.join('uploads', imageFileName);
  if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);

  await pool.query('DELETE FROM vacations WHERE id = ?', [id]);
  res.json({ message: 'Vacation deleted' });
});

export default router;
