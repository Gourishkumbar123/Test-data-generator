// Audio and Video File Generator Service

import fs from 'fs';
import path from 'path';
import ffmpeg from 'fluent-ffmpeg';
import ffmpegStatic from 'ffmpeg-static';

// Set FFmpeg path
ffmpeg.setFfmpegPath(ffmpegStatic);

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

// Generate animated GIF
function generateAnimatedGif(options = {}) {
  const {
    width = 320,
    height = 240,
    duration = 5,
    fps = 10,
    pattern = 'color_bars',
    colors = ['red', 'green', 'blue', 'white', 'black', 'yellow', 'cyan', 'magenta']
  } = options;

  // Simple GIF encoder for test patterns
  // This creates a basic animated GIF with color frames
  const frames = Math.min(Math.max(Math.floor(duration * fps), 1), 50);
  const frameDelay = Math.floor(100 / fps); // in centiseconds

  // GIF Header
  const header = Buffer.from('GIF89a');

  // Logical Screen Descriptor
  const screenDescriptor = Buffer.alloc(7);
  screenDescriptor.writeUInt16LE(width, 0);
  screenDescriptor.writeUInt16LE(height, 2);
  screenDescriptor.writeUInt8(0xF0 | 7, 4); // Global color table flag + color resolution + size
  screenDescriptor.writeUInt8(0, 5); // Background color index
  screenDescriptor.writeUInt8(0, 6); // Pixel aspect ratio

  // Global Color Table (256 colors)
  const colorTable = Buffer.alloc(256 * 3);
  for (let i = 0; i < 256; i++) {
    colorTable[i * 3] = i;     // R
    colorTable[i * 3 + 1] = i; // G
    colorTable[i * 3 + 2] = i; // B
  }

  // Netscape Loop Extension
  const netscapeExt = Buffer.from([
    0x21, 0xFF, 0x0B, // Extension introducer, Application extension, Block size
    0x4E, 0x45, 0x54, 0x53, 0x43, 0x41, 0x50, 0x45, 0x32, 0x2E, 0x30, // "NETSCAPE2.0"
    0x03, 0x01, 0x00, 0x00, // Sub-block size, Loop count (0 = infinite)
    0x00 // Block terminator
  ]);

  // Generate frames
  const frameBuffers = [];
  const colorMap = {
    'red': [255, 0, 0],
    'green': [0, 255, 0],
    'blue': [0, 0, 255],
    'white': [255, 255, 255],
    'black': [0, 0, 0],
    'yellow': [255, 255, 0],
    'cyan': [0, 255, 255],
    'magenta': [255, 0, 255]
  };

  const colorNames = Object.keys(colorMap);
  const patternColors = colors.filter(c => colorMap[c]).length > 0 ? colors.filter(c => colorMap[c]) : colorNames;

  for (let frame = 0; frame < frames; frame++) {
    let frameData;
    
    if (pattern === 'color_bars') {
      // Vertical color bars
      frameData = Buffer.alloc(width * height);
      const barWidth = Math.ceil(width / patternColors.length);
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const colorIndex = Math.floor(x / barWidth) % patternColors.length;
          const colorName = patternColors[colorIndex];
          const colorValue = colorNames.indexOf(colorName);
          frameData[y * width + x] = colorValue;
        }
      }
    } else if (pattern === 'checkerboard') {
      // Checkerboard pattern
      frameData = Buffer.alloc(width * height);
      const squareSize = 20;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const checkerX = Math.floor(x / squareSize);
          const checkerY = Math.floor(y / squareSize);
          const colorIndex = (checkerX + checkerY + frame) % 2;
          frameData[y * width + x] = colorIndex * 255; // Black/white
        }
      }
    } else if (pattern === 'moving_square') {
      // Moving square
      frameData = Buffer.alloc(width * height);
      const squareSize = Math.min(width, height) / 4;
      const centerX = Math.floor((width - squareSize) / 2 + (width - squareSize) * 0.5 * Math.sin(frame * 0.2));
      const centerY = Math.floor((height - squareSize) / 2 + (height - squareSize) * 0.5 * Math.cos(frame * 0.2));
      
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          if (x >= centerX && x < centerX + squareSize && y >= centerY && y < centerY + squareSize) {
            frameData[y * width + x] = 255; // White square
          } else {
            frameData[y * width + x] = 0; // Black background
          }
        }
      }
    } else {
      // Gradient
      frameData = Buffer.alloc(width * height);
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          frameData[y * width + x] = Math.floor((x / width) * 255);
        }
      }
    }

    // Graphic Control Extension
    const gce = Buffer.from([
      0x21, 0xF9, 0x04, // Extension introducer, Graphic Control Label, Block size
      0x00,             // Disposal method, User input flag, Transparent color flag
      frameDelay & 0xFF, (frameDelay >> 8) & 0xFF, // Delay time
      0x00,             // Transparent color index
      0x00              // Block terminator
    ]);

    // Image Descriptor
    const imgDesc = Buffer.alloc(10);
    imgDesc.writeUInt8(0x2C, 0); // Image separator
    imgDesc.writeUInt16LE(0, 1); // Left position
    imgDesc.writeUInt16LE(0, 3); // Top position
    imgDesc.writeUInt16LE(width, 5); // Width
    imgDesc.writeUInt16LE(height, 7); // Height
    imgDesc.writeUInt8(0, 9); // No local color table

    // LZW minimum code size
    const lzwMinCodeSize = Buffer.from([0x08]);

    // Image data (uncompressed for simplicity - each byte is a pixel index)
    // For a real implementation, you'd use LZW compression
    const imgData = Buffer.alloc(1 + frameData.length + 1);
    imgData.writeUInt8(frameData.length, 0); // Block size
    frameData.copy(imgData, 1);
    imgData.writeUInt8(0x00, imgData.length - 1); // Block terminator

    frameBuffers.push(Buffer.concat([gce, imgDesc, lzwMinCodeSize, imgData]));
  }

  // Trailer
  const trailer = Buffer.from([0x3B]);

  // Combine all parts
  const parts = [header, screenDescriptor, colorTable, netscapeExt, ...frameBuffers, trailer];
  const gifBuffer = Buffer.concat(parts);

  return {
    filename: `animated_${pattern}_${Date.now()}.gif`,
    content: gifBuffer.toString('base64'),
    mimeType: 'image/gif',
    width,
    height,
    duration: {
      seconds: duration,
      formatted: `${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, '0')}`
    },
    fps,
    frames,
    pattern,
    isTestGif: true,
    disclaimer: '⚠️ Generated test GIF for software testing purposes only. Not a real video file.'
  };
}

// FFmpeg-based actual video file generation
function generateVideoFile(options = {}) {
  return new Promise((resolve, reject) => {
    const {
      format = 'mp4',
      resolution = '1080p',
      duration = 10,
      fps = 30,
      pattern = 'color_bars',
      bitrate = '1000k',
      width = 1920,
      height = 1080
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
    const actualWidth = width || res.width;
    const actualHeight = height || res.height;

    const outputFilename = `video_${pattern}_${Date.now()}.${format}`;
    // Use process.cwd() for reliable path resolution
    const projectRoot = process.cwd();
    const outputPath = path.join(projectRoot, 'uploads', outputFilename);

    // Ensure uploads directory exists
    const uploadsDir = path.dirname(outputPath);
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Build FFmpeg filter complex for test patterns
    let filterComplex = '';
    const colors = ['red', 'green', 'blue', 'white', 'black', 'yellow', 'cyan', 'magenta'];

    switch (pattern) {
      case 'color_bars':
        filterComplex = `color=c=black:s=${actualWidth}x${actualHeight}:d=${duration}:r=${fps},drawbox=x=0:y=0:w=iw/8:h=ih:color=red,drawbox=x=iw/8:y=0:w=iw/8:h=ih:color=yellow,drawbox=x=iw*2/8:y=0:w=iw/8:h=ih:color=green,drawbox=x=iw*3/8:y=0:w=iw/8:h=ih:color=cyan,drawbox=x=iw*4/8:y=0:w=iw/8:h=ih:color=blue,drawbox=x=iw*5/8:y=0:w=iw/8:h=ih:color=magenta,drawbox=x=iw*6/8:y=0:w=iw/8:h=ih:color=white,drawbox=x=iw*7/8:y=0:w=iw/8:h=ih:color=black`;
        break;
      case 'gradient':
        filterComplex = `geq=r='X*255/W':g='Y*255/H':b='128':d=${duration}:r=${fps}`;
        break;
      case 'checkerboard':
        filterComplex = `color=c=black:s=${actualWidth}x${actualHeight}:d=${duration}:r=${fps},geq=r='if(gt(mod(X,40),20),255,0)':g='if(gt(mod(Y,40),20),255,0)':b='0'`;
        break;
      case 'moving_square':
        filterComplex = `color=c=black:s=${actualWidth}x${actualHeight}:d=${duration}:r=${fps},drawbox=x='min(max(0,(W-w)/2+(W-w)/2*sin(2*PI*t/5))):y='min(max(0,(H-h)/2+(H-h)/2*cos(2*PI*t/5)))':w='min(W/4,W/4)':h='min(H/4,H/4)':color=white:t=fill`;
        break;
      default:
        filterComplex = `color=c=black:s=${actualWidth}x${actualHeight}:d=${duration}:r=${fps}`;
    }

    const formatMap = {
      mp4: 'mp4',
      webm: 'webm',
      avi: 'avi',
      mov: 'mov',
      mkv: 'matroska'
    };

    const ffmpegFormat = formatMap[format] || 'mp4';
    const mimeTypeMap = {
      mp4: 'video/mp4',
      webm: 'video/webm',
      avi: 'video/x-msvideo',
      mov: 'video/quicktime',
      mkv: 'video/x-matroska'
    };

    const mimeType = mimeTypeMap[format] || 'video/mp4';

    // For WebM, use VP8/VP9 codec
    const videoCodec = format === 'webm' ? 'libvpx-vp9' : 'libx264';
    const pixelFormat = format === 'webm' ? 'yuva420p' : 'yuv420p';

    const command = ffmpeg()
      .input(filterComplex)
      .inputFormat('lavfi')
      .videoCodec(videoCodec)
      .outputOptions([
        '-pix_fmt', pixelFormat,
        '-b:v', bitrate,
        '-t', duration.toString(),
        '-r', fps.toString(),
        '-f', ffmpegFormat,
        '-movflags', '+faststart' // For MP4 streaming
      ])
      .output(outputPath)
      .on('end', () => {
        // Read the generated file and convert to base64
        const videoBuffer = fs.readFileSync(outputPath);
        const base64Content = videoBuffer.toString('base64');
        
        // Clean up temp file
        fs.unlinkSync(outputPath);
        
        resolve({
          filename: outputFilename,
          content: base64Content,
          mimeType,
          format,
          resolution: {
            width: actualWidth,
            height: actualHeight,
            label: resolution,
            aspectRatio: `${actualWidth}:${actualHeight}`
          },
          duration: {
            seconds: duration,
            formatted: `${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, '0')}`
          },
          fps,
          bitrate,
          sizeEstimate: Math.round((parseInt(bitrate) * 1000 * duration) / 8 / (1024 * 1024)),
          isTestVideo: true,
          isActualFile: true,
          disclaimer: '⚠️ Generated test video file for software testing purposes only.'
        });
      })
      .on('error', (err) => {
        reject(new Error(`FFmpeg error: ${err.message}`));
      })
      .run();
  });
}

// Generate video file with audio (silent audio track)
function generateVideoWithAudio(options = {}) {
  return new Promise((resolve, reject) => {
    const {
      format = 'mp4',
      resolution = '1080p',
      duration = 10,
      fps = 30,
      pattern = 'color_bars',
      bitrate = '1000k',
      audioBitrate = '128k',
      width = 1920,
      height = 1080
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
    const actualWidth = width || res.width;
    const actualHeight = height || res.height;

    const outputFilename = `video_audio_${pattern}_${Date.now()}.${format}`;
    // Use process.cwd() for reliable path resolution
    const projectRoot = process.cwd();
    const outputPath = path.join(projectRoot, 'uploads', outputFilename);

    const uploadsDir = path.dirname(outputPath);
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const colors = ['red', 'green', 'blue', 'white', 'black', 'yellow', 'cyan', 'magenta'];
    let filterComplex = '';

    switch (pattern) {
      case 'color_bars':
        filterComplex = `color=c=black:s=${actualWidth}x${actualHeight}:d=${duration}:r=${fps},drawbox=x=0:y=0:w=iw/8:h=ih:color=red,drawbox=x=iw/8:y=0:w=iw/8:h=ih:color=yellow,drawbox=x=iw*2/8:y=0:w=iw/8:h=ih:color=green,drawbox=x=iw*3/8:y=0:w=iw/8:h=ih:color=cyan,drawbox=x=iw*4/8:y=0:w=iw/8:h=ih:color=blue,drawbox=x=iw*5/8:y=0:w=iw/8:h=ih:color=magenta,drawbox=x=iw*6/8:y=0:w=iw/8:h=ih:color=white,drawbox=x=iw*7/8:y=0:w=iw/8:h=ih:color=black`;
        break;
      case 'gradient':
        filterComplex = `geq=r='X*255/W':g='Y*255/H':b='128':d=${duration}:r=${fps}`;
        break;
      case 'checkerboard':
        filterComplex = `color=c=black:s=${actualWidth}x${actualHeight}:d=${duration}:r=${fps},geq=r='if(gt(mod(X,40),20),255,0)':g='if(gt(mod(Y,40),20),255,0)':b='0'`;
        break;
      case 'moving_square':
        filterComplex = `color=c=black:s=${actualWidth}x${actualHeight}:d=${duration}:r=${fps},drawbox=x='min(max(0,(W-w)/2+(W-w)/2*sin(2*PI*t/5))):y='min(max(0,(H-h)/2+(H-h)/2*cos(2*PI*t/5)))':w='min(W/4,W/4)':h='min(H/4,H/4)':color=white:t=fill`;
        break;
      default:
        filterComplex = `color=c=black:s=${actualWidth}x${actualHeight}:d=${duration}:r=${fps}`;
    }

    const formatMap = {
      mp4: 'mp4',
      webm: 'webm',
      avi: 'avi',
      mov: 'mov',
      mkv: 'matroska'
    };

    const ffmpegFormat = formatMap[format] || 'mp4';
    const mimeTypeMap = {
      mp4: 'video/mp4',
      webm: 'video/webm',
      avi: 'video/x-msvideo',
      mov: 'video/quicktime',
      mkv: 'video/x-matroska'
    };

    const mimeType = mimeTypeMap[format] || 'video/mp4';
    const videoCodec = format === 'webm' ? 'libvpx-vp9' : 'libx264';
    const audioCodec = format === 'webm' ? 'libopus' : 'aac';
    const pixelFormat = format === 'webm' ? 'yuva420p' : 'yuv420p';

    const command = ffmpeg()
      .input(filterComplex)
      .inputFormat('lavfi')
      // Add silent audio
      .input('anullsrc=channel_layout=stereo:sample_rate=44100')
      .inputFormat('lavfi')
      .videoCodec(videoCodec)
      .audioCodec(audioCodec)
      .outputOptions([
        '-pix_fmt', pixelFormat,
        '-b:v', bitrate,
        '-b:a', audioBitrate,
        '-t', duration.toString(),
        '-r', fps.toString(),
        '-f', ffmpegFormat,
        '-shortest',
        '-movflags', '+faststart'
      ])
      .output(outputPath)
      .on('end', () => {
        const videoBuffer = fs.readFileSync(outputPath);
        const base64Content = videoBuffer.toString('base64');
        fs.unlinkSync(outputPath);
        
        resolve({
          filename: outputFilename,
          content: base64Content,
          mimeType,
          format,
          resolution: {
            width: actualWidth,
            height: actualHeight,
            label: resolution,
            aspectRatio: `${actualWidth}:${actualHeight}`
          },
          duration: {
            seconds: duration,
            formatted: `${Math.floor(duration / 60)}:${String(duration % 60).padStart(2, '0')}`
          },
          fps,
          bitrate,
          sizeEstimate: Math.round((parseInt(bitrate) * 1000 * duration) / 8 / (1024 * 1024)),
          hasAudio: true,
          isTestVideo: true,
          isActualFile: true,
          disclaimer: '⚠️ Generated test video file with silent audio for software testing purposes only.'
        });
      })
      .on('error', (err) => {
        reject(new Error(`FFmpeg error: ${err.message}`));
      })
      .run();
  });
}

export {
  generateAudioMetadata,
  generateSilentAudio,
  generateTestToneAudio,
  generateVideoMetadata,
  generateBlankVideo,
  generateColorPatternVideo,
  generateWatermarkedVideo,
  generateAnimatedGif,
  generateVideoFile,
  generateVideoWithAudio
};
