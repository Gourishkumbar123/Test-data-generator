import express from 'express';
import { generateEdgeCases } from '../services/edgeCaseService.js';

const router = express.Router();

router.post('/generate', (req, res) => {
  try {
    const result = generateEdgeCases();
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
