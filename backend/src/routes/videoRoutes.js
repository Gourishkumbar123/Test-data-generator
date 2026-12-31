import express from 'express';
import { generateVideoMetadata, generateBlankVideo, generateColorPatternVideo, generateWatermarkedVideo, generateAnimatedGif, generateVideoFile, generateVideoWithAudio } from '../services/mediaService.js';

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

// Generate animated GIF (actual file)
router.post('/gif', (req, res) => {
  try {
    const { width, height, duration, fps, pattern, colors } = req.body;
    const result = generateAnimatedGif({ width, height, duration, fps, pattern, colors });
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Generate actual video file (MP4, WebM, AVI, MOV, MKV) using FFmpeg
router.post('/file', async (req, res) => {
  try {
    const { format, resolution, duration, fps, pattern, bitrate, width, height } = req.body;
    
    // Validate duration (limit for server resources)
    const safeDuration = Math.min(Math.max(parseInt(duration) || 10, 1), 30);
    
    const result = await generateVideoFile({ 
      format: format || 'mp4', 
      resolution: resolution || '1080p', 
      duration: safeDuration, 
      fps: parseInt(fps) || 30, 
      pattern: pattern || 'color_bars',
      bitrate: bitrate || '1000k',
      width: parseInt(width),
      height: parseInt(height)
    });
    res.json({ success: true, data: result });
  } catch (error) {
    console.error('Video file generation error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Generate actual video file with silent audio track
router.post('/file-with-audio', async (req, res) => {
  try {
    const { format, resolution, duration, fps, pattern, bitrate, audioBitrate, width, height } = req.body;
    
    // Validate duration (limit for server resources)
    const safeDuration = Math.min(Math.max(parseInt(duration) || 10, 1), 30);
    
    const result = await generateVideoWithAudio({ 
      format: format || 'mp4', 
      resolution: resolution || '1080p', 
      duration: safeDuration, 
      fps: parseInt(fps) || 30, 
      pattern: pattern || 'color_bars',
      bitrate: bitrate || '1000k',
      audioBitrate: audioBitrate || '128k',
      width: parseInt(width),
      height: parseInt(height)
    });
    res.json({ success: true, data: result });
  } catch (error) {
    console.error('Video with audio generation error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;