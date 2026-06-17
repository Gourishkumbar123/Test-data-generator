import express from 'express';
import { generatePersonalInfo, generatePersonalInfos } from '../services/personalService.js';

const router = express.Router();

router.post('/generate', (req, res) => {
  try {
    const { count, country } = req.body;
    if (count && count > 1) {
      const result = generatePersonalInfos(count, country);
      res.json({ success: true, data: result });
    } else {
      const result = generatePersonalInfo(country);
      res.json({ success: true, data: result });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
