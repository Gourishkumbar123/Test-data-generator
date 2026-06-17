import express from 'express';
import { generateDatabaseTestData, tableSchemas } from '../services/databaseService.js';

const router = express.Router();

router.get('/schemas', (req, res) => {
  try {
    res.json({ success: true, data: tableSchemas });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/generate', (req, res) => {
  try {
    const { database, table, count, format } = req.body;
    const result = generateDatabaseTestData({ database, table, count, format });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
