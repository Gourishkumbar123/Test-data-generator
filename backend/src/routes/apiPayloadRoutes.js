import express from 'express';
import { 
  generateJsonPayload, generateLargeJsonPayload, 
  generateXmlPayload, generateGraphQLRequest, 
  generateSoapRequest, generateRestApiExamples,
  generateInvalidPayloads, generateEdgeCasePayloads 
} from '../services/apiPayloadService.js';

const router = express.Router();

router.post('/json', (req, res) => {
  try {
    const { type, depth, arraySize, includeNested, includeArrays } = req.body;
    const result = generateJsonPayload({ type, depth, arraySize, includeNested, includeArrays });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/json/large', (req, res) => {
  try {
    const { recordCount, type } = req.body;
    const result = generateLargeJsonPayload({ recordCount, type });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/xml', (req, res) => {
  try {
    const { type, count } = req.body;
    const result = generateXmlPayload({ type, count });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/graphql', (req, res) => {
  try {
    const { operationType, includeVariables } = req.body;
    const result = generateGraphQLRequest({ operationType, includeVariables });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/soap', (req, res) => {
  try {
    const { service, action } = req.body;
    const result = generateSoapRequest({ service, action });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/rest', (req, res) => {
  try {
    const { method, endpoint } = req.body;
    const result = generateRestApiExamples({ method, endpoint });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/invalid', (req, res) => {
  try {
    const result = generateInvalidPayloads();
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/edge-cases', (req, res) => {
  try {
    const result = generateEdgeCasePayloads();
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
