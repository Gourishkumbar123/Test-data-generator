import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';

const API_URL = '/api/video';

const videoTypes = [
  { id: 'metadata', name: 'Video Metadata' },
  { id: 'blank', name: 'Blank Video' },
  { id: 'color-pattern', name: 'Color Pattern' },
  { id: 'watermarked', name: 'Watermarked Video' },
];

const formats = [
  { id: 'mp4', name: 'MP4' },
  { id: 'avi', name: 'AVI' },
  { id: 'mov', name: 'MOV' },
  { id: 'mkv', name: 'MKV' },
  { id: 'webm', name: 'WebM' },
];

const resolutions = [
  { id: '240p', name: '240p' },
  { id: '480p', name: '480p' },
  { id: '720p', name: '720p (HD)' },
  { id: '1080p', name: '1080p (Full HD)' },
  { id: '4k', name: '4K (Ultra HD)' },
];

const durations = [
  { id: 5, name: '5 seconds' },
  { id: 30, name: '30 seconds' },
  { id: 60, name: '1 minute' },
  { id: 300, name: '5 minutes' },
];

function VideoGenerator({ onGenerate }) {
  const [videoType, setVideoType] = useState('metadata');
  const [format, setFormat] = useState('mp4');
  const [resolution, setResolution] = useState('1080p');
  const [duration, setDuration] = useState(30);
  const [watermarkText, setWatermarkText] = useState('TEST VIDEO');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      let endpoint = '';
      let body = { format, resolution, duration };
      
      switch (videoType) {
        case 'metadata':
          endpoint = '/metadata';
          body = { ...body, fps: 30, bitrate: 5000 };
          break;
        case 'blank':
          endpoint = '/blank';
          body.color = 'black';
          break;
        case 'color-pattern':
          endpoint = '/color-pattern';
          body.pattern = 'gradient';
          break;
        case 'watermarked':
          endpoint = '/watermarked';
          body.watermarkText = watermarkText;
          break;
      }
      
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (data.success) {
        setResult(data.data);
        onGenerate({ title: `Video: ${videoType}`, content: JSON.stringify(data.data, null, 2) });
      }
    } catch (error) {
      console.error('Generation failed:', error);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Video File Generator</h2>
        <p className="text-gray-500">Generate video metadata and specifications for testing video processing systems</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Video Type</label>
            <select value={videoType} onChange={(e) => setVideoType(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {videoTypes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Format</label>
            <select value={format} onChange={(e) => setFormat(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {formats.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Resolution</label>
            <select value={resolution} onChange={(e) => setResolution(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {resolutions.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Duration</label>
            <select value={duration} onChange={(e) => setDuration(parseInt(e.target.value))} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {durations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          {videoType === 'watermarked' && (
            <div>
              <label className="block text-sm font-medium mb-2">Watermark Text</label>
              <input type="text" value={watermarkText} onChange={(e) => setWatermarkText(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700" />
            </div>
          )}
          <button onClick={generate} disabled={loading} className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium flex items-center justify-center gap-2">
            {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
            Generate
          </button>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium">Generated Output</label>
          <textarea value={result ? JSON.stringify(result, null, 2) : ''} readOnly placeholder="Generated data will appear here..." className="w-full h-80 p-4 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 font-mono text-sm resize-none" />
        </div>
      </div>
    </div>
  );
}

export default VideoGenerator;
