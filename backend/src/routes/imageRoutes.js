import express from 'express';
import { generateImage } from '../services/imageService.js';

const router = express.Router();

router.post('/generate', async (req, res) => {
  try {
    const { type, width, height, format, text } = req.body;
    const result = await generateImage({ type, width, height, format, text });
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
