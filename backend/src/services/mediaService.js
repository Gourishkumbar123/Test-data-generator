// Audio and Video File Generator Service

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Audio file metadata generator (actual audio generation would require audio libraries)
function generateAudioMetadata(options = {}) {
  const {
    format = 'mp3',
    duration = 30,
    sampleRate = 44100,
    channels = 2,
    bitrate = 128
  } = options;
  
  const formatMap = {
    mp3: 'audio/mpeg',
    wav: 'audio/wav',
    aac: 'audio/aac',
    flac: 'audio/flac',
    ogg: 'audio/ogg',
    m4a: 'audio/mp4'
  };
  
  return {
    filename: `audio_${Date.now()}.${format}`,
    mimeType: formatMap[format] || 'audio/mpeg',
    format,
    duration: {
      seconds: duration,
      formatted: `${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, '0')}`
    },
    sampleRate,
    channels: channels === 1 ? 'Mono' : 'Stereo',
    bitrate: `${bitrate} kbps`,
    sizeEstimate: Math.round((bitrate * 1000 * duration) / 8 / 1024),
    isTestAudio: true,
    disclaimer: '⚠️ Generated test audio file for software testing purposes only.'
  };
}

// Generate WAV file header (for silent/test tone audio)
function generateWavHeader(duration, sampleRate = 44100, channels = 2, bitsPerSample = 16) {
  const byteRate = sampleRate * channels * bitsPerSample / 8;
  const blockAlign = channels * bitsPerSample / 8;
  const dataSize = Math.floor(duration * byteRate);
  const fileSize = 36 + dataSize;
  
  const header = Buffer.alloc(44);
  
  // RIFF header
  header.write('RIFF', 0);
  header.writeUInt32LE(fileSize, 4);
  header.write('WAVE', 8);
  
  // fmt subchunk
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); // Subchunk1Size
  header.writeUInt16LE(1, 20); // AudioFormat (PCM)
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  
  // data subchunk
  header.write('data', 36);
  header.writeUInt32LE(dataSize, 40);
  
  return header;
}

// Generate silent audio (WAV format)
function generateSilentAudio(options = {}) {
  const {
    duration = 30,
    sampleRate = 44100,
    channels = 2
  } = options;
  
  const header = generateWavHeader(duration, sampleRate, channels);
  const dataSize = Math.floor(duration * sampleRate * channels * 2);
  const silentData = Buffer.alloc(dataSize, 0);
  
  return {
    filename: `silent_audio_${duration}s.wav`,
    content: Buffer.concat([header, silentData]).toString('base64'),
    mimeType: 'audio/wav',
    duration: {
      seconds: duration,
      formatted: `${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, '0')}`
    },
    sampleRate,
    channels: channels === 1 ? 'Mono' : 'Stereo',
    isBase64: true,
    disclaimer: '⚠️ Generated silent audio for software testing purposes only.'
  };
}

// Generate test tone audio (WAV format)
function generateTestToneAudio(options = {}) {
  const {
    duration = 10,
    frequency = 440, // A4 note
    sampleRate = 44100,
    channels = 2
  } = options;
  
  const header = generateWavHeader(duration, sampleRate, channels);
  const samples = Math.floor(duration * sampleRate);
  const audioData = Buffer.alloc(samples * channels * 2);
  
  const amplitude = 16000;
  
  for (let i = 0; i < samples; i++) {
    const t = i / sampleRate;
    const value = Math.floor(amplitude * Math.sin(2 * Math.PI * frequency * t));
    
    for (let ch = 0; ch < channels; ch++) {
      const offset = (i * channels + ch) * 2;
      audioData.writeInt16LE(value, offset);
    }
  }
  
  return {
    filename: `test_tone_${frequency}hz.wav`,
    content: Buffer.concat([header, audioData]).toString('base64'),
    mimeType: 'audio/wav',
    duration: {
      seconds: duration,
      formatted: `${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, '0')}`
    },
    frequency: `${frequency} Hz`,
    sampleRate,
    channels: channels === 1 ? 'Mono' : 'Stereo',
    isBase64: true,
    disclaimer: '⚠️ Generated test tone audio for software testing purposes only.'
  };
}

// Video file metadata generator
function generateVideoMetadata(options = {}) {
  const {
    format = 'mp4',
    resolution = '1080p',
    duration = 30,
    fps = 30,
    bitrate = 5000
  } = options;
  
  const resolutionMap = {
    '240p': { width: 426, height: 240 },
    '360p': { width: 640, height: 360 },
    '480p': { width: 854, height: 480 },
    '720p': { width: 1280, height: 720 },
    '1080p': { width: 1920, height: 1080 },
    '4k': { width: 3840, height: 2160 }
  };
  
  const formatMap = {
    mp4: 'video/mp4',
    avi: 'video/x-msvideo',
    mov: 'video/quicktime',
    mkv: 'video/x-matroska',
    webm: 'video/webm'
  };
  
  const res = resolutionMap[resolution] || resolutionMap['1080p'];
  const sizeEstimate = Math.round((bitrate * 1000 * duration) / 8 / (1024 * 1024));
  
  return {
    filename: `video_${Date.now()}.${format}`,
    mimeType: formatMap[format] || 'video/mp4',
    format,
    resolution: {
      ...res,
      label: resolution,
      aspectRatio: `${res.width}:${res.height}`
    },
    duration: {
      seconds: duration,
      formatted: `${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, '0')}`
    },
    fps,
    bitrate: `${bitrate} kbps`,
    sizeEstimate,
    isTestVideo: true,
    disclaimer: '⚠️ Generated test video for software testing purposes only.'
  };
}

// Generate blank video description
function generateBlankVideo(options = {}) {
  const {
    resolution = '1080p',
    duration = 30,
    format = 'mp4',
    color = 'black'
  } = options;
  
  const resolutionMap = {
    '240p': { width: 426, height: 240 },
    '360p': { width: 640, height: 360 },
    '480p': { width: 854, height: 480 },
    '720p': { width: 1280, height: 720 },
    '1080p': { width: 1920, height: 1080 },
    '4k': { width: 3840, height: 2160 }
  };
  
  const res = resolutionMap[resolution] || resolutionMap['1080p'];
  
  return {
    filename: `blank_video_${resolution}.${format}`,
    mimeType: 'video/mp4',
    format,
    resolution: { ...res, label: resolution },
    duration: {
      seconds: duration,
      formatted: `${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, '0')}`
    },
    color,
    description: `Blank ${color} video at ${resolution} resolution`,
    isTestVideo: true,
    note: 'This is a placeholder description. Actual video generation requires FFmpeg or similar tools.',
    disclaimer: '⚠️ Generated test video metadata for software testing purposes only.'
  };
}

// Generate color pattern video description
function generateColorPatternVideo(options = {}) {
  const {
    resolution = '1080p',
    duration = 30,
    format = 'mp4',
    pattern = 'gradient'
  } = options;
  
  const resolutionMap = {
    '240p': { width: 426, height: 240 },
    '360p': { width: 640, height: 360 },
    '480p': { width: 854, height: 480 },
    '720p': { width: 1280, height: 720 },
    '1080p': { width: 1920, height: 1080 },
    '4k': { width: 3840, height: 2160 }
  };
  
  const patterns = ['gradient', 'color_bars', 'checkerboard', 'moving_square'];
  const colors = ['red', 'blue', 'green', 'white', 'black', 'yellow', 'cyan', 'magenta'];
  
  const res = resolutionMap[resolution] || resolutionMap['1080p'];
  
  return {
    filename: `color_pattern_${pattern}.${format}`,
    mimeType: 'video/mp4',
    format,
    resolution: { ...res, label: resolution },
    duration: {
      seconds: duration,
      formatted: `${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, '0')}`
    },
    pattern,
    colors: randomElement(colors),
    description: `${pattern.replace('_', ' ')} color pattern at ${resolution}`,
    isTestVideo: true,
    note: 'This is a placeholder description. Actual video generation requires FFmpeg or similar tools.',
    disclaimer: '⚠️ Generated test video metadata for software testing purposes only.'
  };
}

// Generate watermarked video description
function generateWatermarkedVideo(options = {}) {
  const {
    resolution = '1080p',
    duration = 30,
    format = 'mp4',
    watermarkText = 'TEST VIDEO'
  } = options;
  
  const resolutionMap = {
    '240p': { width: 426, height: 240 },
    '360p': { width: 640, height: 360 },
    '480p': { width: 854, height: 480 },
    '720p': { width: 1280, height: 720 },
    '1080p': { width: 1920, height: 1080 },
    '4k': { width: 3840, height: 2160 }
  };
  
  const res = resolutionMap[resolution] || resolutionMap['1080p'];
  
  return {
    filename: `watermarked_video.${format}`,
    mimeType: 'video/mp4',
    format,
    resolution: { ...res, label: resolution },
    duration: {
      seconds: duration,
      formatted: `${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, '0')}`
    },
    watermark: {
      text: watermarkText,
      position: 'bottom-right',
      opacity: '50%',
      size: 'small'
    },
    description: `Video with "${watermarkText}" watermark`,
    isTestVideo: true,
    note: 'This is a placeholder description. Actual video generation requires FFmpeg or similar tools.',
    disclaimer: '⚠️ Generated test video metadata for software testing purposes only.'
  };
}

export {
  generateAudioMetadata,
  generateSilentAudio,
  generateTestToneAudio,
  generateVideoMetadata,
  generateBlankVideo,
  generateColorPatternVideo,
  generateWatermarkedVideo
};
