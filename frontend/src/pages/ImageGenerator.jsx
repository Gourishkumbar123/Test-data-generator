import React, { useState } from 'react';
import { Download, RefreshCw } from 'lucide-react';

const API_URL = '/api/images';

const imageTypes = [
  { id: 'placeholder', name: 'Placeholder Image' },
  { id: 'qrcode', name: 'QR Code' },
  { id: 'barcode', name: 'Barcode' },
  { id: 'color', name: 'Random Color' },
  { id: 'avatar', name: 'User Avatar' },
  { id: 'broken', name: 'Broken Image' },
  { id: 'product', name: 'Product Placeholder' },
];

const formats = [
  { id: 'png', name: 'PNG' },
  { id: 'svg', name: 'SVG' },
];

const sizes = [
  { width: 50, height: 50, name: '50x50 (Icon)' },
  { width: 100, height: 100, name: '100x100 (Thumbnail)' },
  { width: 200, height: 200, name: '200x200 (Small)' },
  { width: 500, height: 500, name: '500x500 (Medium)' },
  { width: 1024, height: 1024, name: '1024x1024 (Large)' },
];

function ImageGenerator({ onGenerate }) {
  const [imageType, setImageType] = useState('placeholder');
  const [format, setFormat] = useState('png');
  const [size, setSize] = useState('200');
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const selectedSize = sizes.find(s => s.width.toString() === size) || sizes[2];
      const response = await fetch(`${API_URL}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: imageType,
          format,
          width: selectedSize.width,
          height: selectedSize.height,
          text: text || 'Test'
        }),
      });
      const data = await response.json();
      if (data.success) {
        setResult(data);
        onGenerate({ title: `Image: ${imageType}`, content: `Generated ${imageType} in ${format} format` });
      }
    } catch (error) {
      console.error('Generation failed:', error);
    }
    setLoading(false);
  };

  const downloadImage = () => {
    if (!result) return;
    
    if (result.isBase64 && result.content) {
      const byteCharacters = atob(result.content);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: result.mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = result.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else if (result.content) {
      const blob = new Blob([result.content], { type: result.mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = result.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Image Generator</h2>
        <p className="text-gray-500">Generate QR codes, barcodes, placeholders, avatars, and more</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Image Type</label>
            <select value={imageType} onChange={(e) => setImageType(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {imageTypes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Format</label>
            <select value={format} onChange={(e) => setFormat(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {formats.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Size</label>
            <select value={size} onChange={(e) => setSize(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {sizes.map((s) => <option key={s.width} value={s.width}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Text (optional)</label>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text for QR/barcode" className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700" />
          </div>
          <button onClick={generate} disabled={loading} className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium flex items-center justify-center gap-2">
            {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
            Generate Image
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">Preview</label>
            {result && <button onClick={downloadImage} className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium flex items-center gap-2">
              <Download className="w-4 h-4" /> Download
            </button>}
          </div>
          <div className="h-80 rounded-lg border bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
            {result ? (
              result.isBase64 ? (
                <img src={`data:${result.mimeType};base64,${result.content}`} alt="Generated" className="max-w-full max-h-full object-contain" />
              ) : (
                <div dangerouslySetInnerHTML={{ __html: result.content }} className="max-w-full max-h-full" />
              )
            ) : (
              <span className="text-gray-400">Image preview will appear here</span>
            )}
          </div>
          {result && <p className="text-sm text-gray-500">{result.filename}</p>}
        </div>
      </div>
    </div>
  );
}

export default ImageGenerator;
