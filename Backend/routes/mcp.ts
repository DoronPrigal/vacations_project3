import { Router } from 'express';
import OpenAI from 'openai';
import { pool } from '../index';
import { authMiddleware } from '../authMiddleware';

const router = Router();

// POST /api/mcp/ask
router.post('/ask', authMiddleware, async (req, res) => {
  const { question } = req.body;

  if (!question) {
    res.status(400).json({ error: 'Question is required' });
    return;
  }

  // Fetch current DB data as context
  const [vacations] = await pool.query(
    `SELECT destination, description, startDate, endDate, price,
      COUNT(l.userId) as likesCount
     FROM vacations v
     LEFT JOIN likes l ON v.id = l.vacationId
     GROUP BY v.id
     ORDER BY v.startDate ASC`
  );

  const context = JSON.stringify(vacations, null, 2);

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: process.env.LLM_BASE_URL,
  });

  const completion = await openai.chat.completions.create({
    model: process.env.LLM_MODEL || 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `You are a helpful assistant for a vacation booking system. 
Answer questions based only on the following vacation data from the database:
${context}
Be concise and factual. Answer in English.`,
      },
      {
        role: 'user',
        content: question,
      },
    ],
    max_tokens: 400,
  });

  const answer = completion.choices[0]?.message?.content ?? 'No answer available.';
  res.json({ answer });
});

export default router;
