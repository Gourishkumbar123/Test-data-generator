import express from 'express';
import { generateCreditCard, generateDebitCard, generateBankAccountData, generateUPIId, generateTransactionId } from '../services/financialService.js';

const router = express.Router();

router.post('/card', (req, res) => {
  try {
    const { type, count } = req.body;
    const results = [];
    const num = count || 1;
    for (let i = 0; i < num; i++) {
      results.push(generateCreditCard(type));
    }
    res.json({ success: true, data: num === 1 ? results[0] : results });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/debit-card', (req, res) => {
  try {
    const { type, count } = req.body;
    const results = [];
    const num = count || 1;
    for (let i = 0; i < num; i++) {
      results.push(generateDebitCard(type));
    }
    res.json({ success: true, data: num === 1 ? results[0] : results });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/bank-account', (req, res) => {
  try {
    const { country, count } = req.body;
    const result = generateBankAccountData(count || 1, country);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/upi', (req, res) => {
  try {
    const { count } = req.body;
    const results = [];
    const num = count || 1;
    for (let i = 0; i < num; i++) {
      results.push({ upiId: generateUPIId() });
    }
    res.json({ success: true, data: num === 1 ? results[0] : results });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/transaction', (req, res) => {
  try {
    const { count } = req.body;
    const results = [];
    const num = count || 1;
    for (let i = 0; i < num; i++) {
      results.push({ transactionId: generateTransactionId() });
    }
    res.json({ success: true, data: num === 1 ? results[0] : results });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
