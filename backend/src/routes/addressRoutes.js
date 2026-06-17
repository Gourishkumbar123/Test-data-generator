import express from 'express';
import { generateAddress, generateAddresses } from '../services/addressService.js';

const router = express.Router();

router.post('/generate', (req, res) => {
  try {
    const { count, country } = req.body;
    if (count && count > 1) {
      const result = generateAddresses(count, country);
      res.json({ success: true, data: result });
    } else {
      const result = generateAddress(country);
      res.json({ success: true, data: result });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
