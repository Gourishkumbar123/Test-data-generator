import express from 'express';
import {
  generateTxtFile, generateCsvFile, generateJsonFile,
  generateXmlFile, generateYamlFile, generateSqlFile,
  generateLogFile, generatePdfFile, generateDocxFile,
  generateXlsxFile
} from '../services/fileService.js';

const router = express.Router();

router.post('/txt', (req, res) => {
  try {
    const { content, lines } = req.body;
    const result = generateTxtFile({ content, lines });
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/csv', (req, res) => {
  try {
    const { type, rows, includeHeaders } = req.body;
    const result = generateCsvFile({ type, rows, includeHeaders });
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/json', (req, res) => {
  try {
    const { type, count, pretty } = req.body;
    const result = generateJsonFile({ type, count, pretty });
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/xml', (req, res) => {
  try {
    const { type, count } = req.body;
    const result = generateXmlFile({ type, count });
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/yaml', (req, res) => {
  try {
    const { type, count } = req.body;
    const result = generateYamlFile({ type, count });
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/sql', (req, res) => {
  try {
    const { type, count, database } = req.body;
    const result = generateSqlFile({ type, count, database });
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/log', (req, res) => {
  try {
    const { lines, logLevel } = req.body;
    const result = generateLogFile({ lines, logLevel });
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/pdf', async (req, res) => {
  try {
    const { type, count, title } = req.body;
    const result = await generatePdfFile({ type, count, title });
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/docx', async (req, res) => {
  try {
    const { type, count, title } = req.body;
    const result = await generateDocxFile({ type, count, title });
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/xlsx', async (req, res) => {
  try {
    const { type, count } = req.body;
    const result = await generateXlsxFile({ type, count });
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
