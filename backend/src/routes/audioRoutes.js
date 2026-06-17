import express from 'express';
import { generateAudioMetadata, generateSilentAudio, generateTestToneAudio } from '../services/mediaService.js';

const router = express.Router();

router.post('/metadata', (req, res) => {
  try {
    const { format, duration, sampleRate, channels, bitrate } = req.body;
    const result = generateAudioMetadata({ format, duration, sampleRate, channels, bitrate });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/silent', (req, res) => {
  try {
    const { duration, sampleRate, channels } = req.body;
    const result = generateSilentAudio({ duration, sampleRate, channels });
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/test-tone', (req, res) => {
  try {
    const { duration, frequency, sampleRate, channels } = req.body;
    const result = generateTestToneAudio({ duration, frequency, sampleRate, channels });
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
