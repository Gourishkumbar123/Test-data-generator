import express from 'express';
import { generatePerformanceData, generateJMeterData, generateLocustData, generateGatlingData, generateLoadRunnerData } from '../services/edgeCaseService.js';

const router = express.Router();

router.post('/generate', (req, res) => {
  try {
    const { format, recordCount, type, includeLargePayloads } = req.body;
    const result = generatePerformanceData({ format, recordCount, type, includeLargePayloads });
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/jmeter', (req, res) => {
  try {
    const { count, format } = req.body;
    const result = generateJMeterData({ count, format });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/locust', (req, res) => {
  try {
    const { count } = req.body;
    const result = generateLocustData({ count });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/gatling', (req, res) => {
  try {
    const { count } = req.body;
    const result = generateGatlingData({ count });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/loadrunner', (req, res) => {
  try {
    const { count } = req.body;
    const result = generateLoadRunnerData({ count });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
