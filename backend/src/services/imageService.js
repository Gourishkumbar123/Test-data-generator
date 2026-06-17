// Image Generator Service
import QRCode from 'qrcode';
import bwipjs from 'bwip-js';

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Generate a simple PNG image buffer
function generateSimplePng(width, height, color = { r: 128, g: 128, b: 128 }) {
  // Create a simple PNG using raw pixel data
  const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  
  // CRC32 table
  const crcTable = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = ((c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1));
    }
    crcTable[n] = c;
  }
  
  function crc32(buf) {
    let crc = 0xffffffff;
    for (let i = 0; i < buf.length; i++) {
      crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }
  
  function createChunk(type, data) {
    const length = Buffer.alloc(4);
    length.writeUInt32BE(data.length);
    const typeBuffer = Buffer.from(type);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])));
    return Buffer.concat([length, typeBuffer, data, crc]);
  }
  
  // IHDR chunk
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // color type (RGB)
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace
  
  // IDAT chunk (image data)
  const rawData = [];
  for (let y = 0; y < height; y++) {
    rawData.push(0); // filter byte
    for (let x = 0; x < width; x++) {
      rawData.push(color.r, color.g, color.b);
    }
  }
  
  // Simple compression using deflate (store method)
  const compressed = [];
  for (let i = 0; i < rawData.length; i += 65535) {
    const chunk = rawData.slice(i, i + 65535);
    compressed.push(0x78, 0x01); // zlib header
    const len = chunk.length;
    compressed.push(len & 0xff, (len >> 8) & 0xff);
    compressed.push((~len) & 0xff, ((~len) >> 8) & 0xff);
    compressed.push(...chunk);
  }
  // Add Adler-32 checksum
  let a = 1, b = 0;
  for (let i = 0; i < rawData.length; i++) {
    a = (a + rawData[i]) % 65521;
    b = (b + a) % 65521;
  }
  compressed.push((b >> 8) & 0xff, b & 0xff, (a >> 8) & 0xff, a & 0xff);
  
  // IEND chunk
  const iend = Buffer.alloc(0);
  
  return Buffer.concat([
    PNG_SIGNATURE,
    createChunk('IHDR', ihdr),
    createChunk('IDAT', Buffer.from(compressed)),
    createChunk('IEND', iend)
  ]);
}

// Generate a placeholder image
async function generatePlaceholderImage(options = {}) {
  const {
    width = 200,
    height = 200,
    format = 'png',
    text = '',
    bgColor = '#CCCCCC',
    textColor = '#666666',
    fontSize = 20
  } = options;
  
  if (format === 'svg') {
    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="${bgColor}"/>
  ${text ? `<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${textColor}" font-size="${fontSize}px">${text || `${width}x${height}`}</text>` : ''}
  <text x="50%" y="90%" dominant-baseline="middle" text-anchor="middle" fill="${textColor}" font-size="10px">${width} x ${height}</text>
</svg>`;
    return {
      filename: `placeholder_${width}x${height}.svg`,
      content: svg,
      mimeType: 'image/svg+xml',
      width,
      height
    };
  }
  
  // For PNG, JPG, etc., generate base64 encoded image
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 128, g: 128, b: 128 };
  };
  
  const bg = hexToRgb(bgColor);
  const pngBuffer = generateSimplePng(width, height, bg);
  
  if (format === 'png') {
    return {
      filename: `placeholder_${width}x${height}.png`,
      content: pngBuffer.toString('base64'),
      mimeType: 'image/png',
      width,
      height,
      isBase64: true
    };
  }
  
  // For other formats, return PNG
  return {
    filename: `placeholder_${width}x${height}.png`,
    content: pngBuffer.toString('base64'),
    mimeType: 'image/png',
    width,
    height,
    isBase64: true
  };
}

// Generate QR Code
async function generateQRCode(options = {}) {
  const {
    text = 'https://example.com',
    size = 200,
    format = 'png',
    errorCorrectionLevel = 'M'
  } = options;
  
  try {
    if (format === 'svg') {
      const svg = await QRCode.toString(text, {
        type: 'svg',
        width: size,
        margin: 2,
        errorCorrectionLevel
      });
      return {
        filename: `qrcode_${Date.now()}.svg`,
        content: svg,
        mimeType: 'image/svg+xml',
        size
      };
    }
    
    const png = await QRCode.toDataURL(text, {
      width: size,
      margin: 2,
      errorCorrectionLevel
    });
    
    return {
      filename: `qrcode_${Date.now()}.png`,
      content: png.split(',')[1],
      mimeType: 'image/png',
      size,
      isBase64: true
    };
  } catch (error) {
    throw new Error(`Failed to generate QR code: ${error.message}`);
  }
}

// Generate Barcode
async function generateBarcode(options = {}) {
  const {
    text = '123456789012',
    format = 'png',
    type = 'code128',
    scale = 2,
    height = 50
  } = options;
  
  try {
    const png = await new Promise((resolve, reject) => {
      bwipjs.toBuffer({
        bcid: type,
        text: text,
        scale: scale,
        height: height,
        includetext: true,
        textxalign: 'center'
      }, (err, png) => {
        if (err) reject(err);
        else resolve(png);
      });
    });
    
    return {
      filename: `barcode_${text}.png`,
      content: png.toString('base64'),
      mimeType: 'image/png',
      type,
      isBase64: true
    };
  } catch (error) {
    throw new Error(`Failed to generate barcode: ${error.message}`);
  }
}

// Generate random colored image
async function generateColoredImage(options = {}) {
  const {
    width = 200,
    height = 200,
    format = 'png'
  } = options;
  
  const r = randomInt(0, 255);
  const g = randomInt(0, 255);
  const b = randomInt(0, 255);
  
  if (format === 'svg') {
    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="rgb(${r},${g},${b})"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="24px">${width}x${height}</text>
</svg>`;
    return {
      filename: `color_${width}x${height}.svg`,
      content: svg,
      mimeType: 'image/svg+xml',
      width,
      height,
      color: `rgb(${r},${g},${b})`
    };
  }
  
  const pngBuffer = generateSimplePng(width, height, { r, g, b });
  
  return {
    filename: `color_${width}x${height}.png`,
    content: pngBuffer.toString('base64'),
    mimeType: 'image/png',
    width,
    height,
    color: `rgb(${r},${g},${b})`,
    isBase64: true
  };
}

// Generate user avatar placeholder
async function generateAvatar(options = {}) {
  const {
    size = 200,
    name = 'User',
    format = 'png'
  } = options;
  
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'];
  const bgColor = randomElement(colors);
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  
  if (format === 'svg') {
    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="${bgColor}" rx="${size/2}"/>
  <text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" fill="white" font-size="${size/3}px" font-family="Arial, sans-serif" font-weight="bold">${initials}</text>
</svg>`;
    return {
      filename: `avatar_${initials}.svg`,
      content: svg,
      mimeType: 'image/svg+xml',
      size,
      initials,
      bgColor
    };
  }
  
  // For PNG, create a circular placeholder
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 128, g: 128, b: 128 };
  };
  
  const bg = hexToRgb(bgColor);
  const pngBuffer = generateSimplePng(size, size, bg);
  
  return {
    filename: `avatar_${initials}.png`,
    content: pngBuffer.toString('base64'),
    mimeType: 'image/png',
    size,
    initials,
    bgColor,
    isBase64: true
  };
}

// Generate broken image placeholder
async function generateBrokenImage(options = {}) {
  const {
    width = 200,
    height = 200,
    format = 'svg'
  } = options;
  
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f0f0f0"/>
  <circle cx="${width/2}" cy="${height/2}" r="${Math.min(width, height)/4}" fill="none" stroke="#ccc" stroke-width="2"/>
  <line x1="${width/4}" y1="${height/4}" x2="${3*width/4}" y2="${3*height/4}" stroke="#ccc" stroke-width="2"/>
  <line x1="${3*width/4}" y1="${height/4}" x2="${width/4}" y2="${3*height/4}" stroke="#ccc" stroke-width="2"/>
  <text x="50%" y="85%" dominant-baseline="middle" text-anchor="middle" fill="#999" font-size="12px">No Image</text>
</svg>`;
  
  return {
    filename: `broken_image.svg`,
    content: svg,
    mimeType: 'image/svg+xml',
    width,
    height,
    description: 'Broken image placeholder for testing error handling'
  };
}

// Generate product image placeholder
async function generateProductImage(options = {}) {
  const {
    width = 500,
    height = 500,
    format = 'svg',
    productId = 'PROD-001'
  } = options;
  
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#f8f9fa"/>
  <rect x="${width*0.15}" y="${height*0.1}" width="${width*0.7}" height="${height*0.5}" fill="none" stroke="#dee2e6" stroke-width="2" rx="4"/>
  <circle cx="${width/2}" cy="${height*0.35}" r="${Math.min(width, height)*0.15}" fill="#e9ecef"/>
  <rect x="${width*0.25}" y="${height*0.65}" width="${width*0.5}" height="8" fill="#dee2e6" rx="2"/>
  <rect x="${width*0.3}" y="${height*0.73}" width="${width*0.4}" height="6" fill="#f1f3f5" rx="2"/>
  <text x="50%" y="95%" dominant-baseline="middle" text-anchor="middle" fill="#adb5bd" font-size="10px">${productId}</text>
</svg>`;
  
  return {
    filename: `product_${productId}.svg`,
    content: svg,
    mimeType: 'image/svg+xml',
    width,
    height,
    description: 'Product image placeholder'
  };
}

// Main image generator function
async function generateImage(options = {}) {
  const {
    type = 'placeholder',
    width = 200,
    height = 200,
    format = 'png',
    text = '',
    ...additionalOptions
  } = options;
  
  switch (type) {
    case 'placeholder':
      return generatePlaceholderImage({ width, height, format, text });
    case 'qrcode':
      return generateQRCode({ text: text || 'https://example.com', size: width, format });
    case 'barcode':
      return generateBarcode({ text: text || '123456789', scale: Math.floor(width / 100), height: height / 4 });
    case 'color':
    case 'colored':
      return generateColoredImage({ width, height, format });
    case 'avatar':
      return generateAvatar({ size: Math.min(width, height), name: text || 'User', format });
    case 'broken':
    case 'broken_image':
      return generateBrokenImage({ width, height, format });
    case 'product':
      return generateProductImage({ width, height, format, productId: text || 'PROD-001' });
    default:
      return generatePlaceholderImage({ width, height, format });
  }
}

export {
  generateImage,
  generatePlaceholderImage,
  generateQRCode,
  generateBarcode,
  generateColoredImage,
  generateAvatar,
  generateBrokenImage,
  generateProductImage
};
