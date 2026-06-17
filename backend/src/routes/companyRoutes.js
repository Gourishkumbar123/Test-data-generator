import express from 'express';
import { generateEmployeeData, generateEmployeeDataBulk, generateCompanyData } from '../services/companyService.js';

const router = express.Router();

router.post('/employee', (req, res) => {
  try {
    const { count } = req.body;
    if (count && count > 1) {
      const result = generateEmployeeDataBulk(count);
      res.json({ success: true, data: result });
    } else {
      const result = generateEmployeeData();
      res.json({ success: true, data: result });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/company', (req, res) => {
  try {
    const result = generateCompanyData();
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
