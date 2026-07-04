import { Router } from 'express';
import OpenAI from 'openai';
import { authMiddleware } from '../authMiddleware';

const router = Router();

// POST /api/ai/recommend
router.post('/recommend', authMiddleware, async (req, res) => {
  const { destination } = req.body;

  if (!destination) {
    res.status(400).json({ error: 'Destination is required' });
    return;
  }

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: process.env.LLM_BASE_URL,
  });

  const completion = await openai.chat.completions.create({
    model: process.env.LLM_MODEL || 'gpt-4o-mini',
    messages: [
      {
        role: 'user',
        content: `Give me 3 concise travel tips for visiting ${destination}. Keep it brief and practical.`,
      },
    ],
    max_tokens: 300,
  });

  const recommendation = completion.choices[0]?.message?.content ?? 'No recommendation available.';
  res.json({ recommendation });
});

export default router;
