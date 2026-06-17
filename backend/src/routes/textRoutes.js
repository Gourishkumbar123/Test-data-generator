import express from 'express';
import { generateText } from '../services/textService.js';

const router = express.Router();

router.post('/generate', (req, res) => {
  try {
    const { type, count, language, passwordLength } = req.body;
    const result = generateText({ type, count, language, passwordLength });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
