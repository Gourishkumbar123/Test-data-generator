import express from 'express';
import { generateVideoMetadata, generateBlankVideo, generateColorPatternVideo, generateWatermarkedVideo } from '../services/mediaService.js';

const router = express.Router();

router.post('/metadata', (req, res) => {
  try {
    const { format, resolution, duration, fps, bitrate } = req.body;
    const result = generateVideoMetadata({ format, resolution, duration, fps, bitrate });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/blank', (req, res) => {
  try {
    const { resolution, duration, format, color } = req.body;
    const result = generateBlankVideo({ resolution, duration, format, color });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/color-pattern', (req, res) => {
  try {
    const { resolution, duration, format, pattern } = req.body;
    const result = generateColorPatternVideo({ resolution, duration, format, pattern });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/watermarked', (req, res) => {
  try {
    const { resolution, duration, format, watermarkText } = req.body;
    const result = generateWatermarkedVideo({ resolution, duration, format, watermarkText });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
