import express from 'express';
import { generateGovernmentId, generateAllGovernmentIds } from '../services/governmentService.js';

const router = express.Router();

router.post('/generate', (req, res) => {
  try {
    const { type } = req.body;
    const result = generateGovernmentId(type);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/all', (req, res) => {
  try {
    const result = generateAllGovernmentIds();
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
