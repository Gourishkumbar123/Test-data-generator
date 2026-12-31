import React, { useState, useRef } from 'react';
import { Copy, Download, RefreshCw, Play, Pause, Volume2, VolumeX, FileJson, FileText, Film, Image } from 'lucide-react';
import { formatAsText, copyData, downloadData } from '../lib/formatters';

const API_URL = '/api/video';

const videoTypes = [
  { id: 'metadata', name: 'Video Metadata (JSON only)' },
  { id: 'blank', name: 'Blank Video Spec (JSON only)' },
  { id: 'color-pattern', name: 'Color Pattern Spec (JSON only)' },
  { id: 'watermarked', name: 'Watermarked Video Spec (JSON only)' },
  { id: 'gif', name: 'Animated GIF (Actual File)', isActualFile: true },
  { id: 'file', name: 'Actual Video File (MP4/WebM)', isActualFile: true, description: 'Generates real video file using FFmpeg' },
  { id: 'file-with-audio', name: 'Video File + Silent Audio', isActualFile: true, description: 'Real video file with silent audio track' },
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
  { id: 10, name: '10 seconds' },
  { id: 30, name: '30 seconds' },
];

const gifPatterns = [
  { id: 'color_bars', name: 'Color Bars' },
  { id: 'checkerboard', name: 'Checkerboard' },
  { id: 'moving_square', name: 'Moving Square' },
  { id: 'gradient', name: 'Gradient' },
];

const videoPatterns = [
  { id: 'color_bars', name: 'Color Bars (SMPTE)' },
  { id: 'checkerboard', name: 'Checkerboard' },
  { id: 'moving_square', name: 'Moving Square' },
  { id: 'gradient', name: 'Gradient' },
];

function base64ToBlob(base64, mimeType) {
  const byteCharacters = atob(base64);
  const byteArrays = [];
  for (let offset = 0; offset < byteCharacters.length; offset += 512) {
    const slice = byteCharacters.slice(offset, offset + 512);
    const byteNumbers = new Array(slice.length);
    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }
    byteArrays.push(new Uint8Array(byteNumbers));
  }
  return new Blob(byteArrays, { type: mimeType });
}

function VideoGenerator({ onGenerate }) {
  const [videoType, setVideoType] = useState('metadata');
  const [format, setFormat] = useState('mp4');
  const [resolution, setResolution] = useState('1080p');
  const [duration, setDuration] = useState(10);
  const [watermarkText, setWatermarkText] = useState('TEST VIDEO');
  const [gifWidth, setGifWidth] = useState(320);
  const [gifHeight, setGifHeight] = useState(240);
  const [gifFps, setGifFps] = useState(10);
  const [gifPattern, setGifPattern] = useState('color_bars');
  const [videoPattern, setVideoPattern] = useState('color_bars');
  const [videoBitrate, setVideoBitrate] = useState('1000k');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [outputFormat, setOutputFormat] = useState('json');
  const [previewUrl, setPreviewUrl] = useState(null);
  const videoRef = useRef(null);

  const selectedType = videoTypes.find(t => t.id === videoType);
  const isActualFile = selectedType?.isActualFile || false;
  const isMetadataOnly = !isActualFile;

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
        case 'gif':
          endpoint = '/gif';
          body = { 
            width: gifWidth, 
            height: gifHeight, 
            duration: Math.min(duration, 10), 
            fps: gifFps,
            pattern: gifPattern
          };
          break;
        case 'file':
          endpoint = '/file';
          body = { 
            format, 
            resolution, 
            duration: Math.min(duration, 30), 
            fps: 30, 
            pattern: videoPattern,
            bitrate: videoBitrate
          };
          break;
        case 'file-with-audio':
          endpoint = '/file-with-audio';
          body = { 
            format, 
            resolution, 
            duration: Math.min(duration, 30), 
            fps: 30, 
            pattern: videoPattern,
            bitrate: videoBitrate,
            audioBitrate: '128k'
          };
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
        onGenerate({ 
          title: `Video: ${videoType}`, 
          content: outputFormat === 'text' ? formatAsText(data.data, 'video') : JSON.stringify(data.data, null, 2) 
        });
        
        // Create preview for actual files (GIF, MP4, WebM)
        if (isActualFile && data.data.content && data.data.mimeType) {
          if (previewUrl) URL.revokeObjectURL(previewUrl);
          const blob = base64ToBlob(data.data.content, data.data.mimeType);
          setPreviewUrl(URL.createObjectURL(blob));
        } else {
          if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
            setPreviewUrl(null);
          }
        }
      }
    } catch (error) {
      console.error('Generation failed:', error);
    }
    setLoading(false);
  };

  const handleCopy = async () => {
    await copyData(result, outputFormat, 'video');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (isActualFile && result?.content && result?.mimeType && result?.filename) {
      // Download actual video/GIF file
      const blob = base64ToBlob(result.content, result.mimeType);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = result.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else {
      // Download metadata as JSON/text
      downloadData(result, `video_${videoType}_${Date.now()}`, outputFormat, 'video');
    }
  };

  const displayContent = result ? (outputFormat === 'text' ? formatAsText(result, 'video') : JSON.stringify(result, null, 2)) : '';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Film className="w-6 h-6 text-blue-500" />
          Video Generator
        </h2>
        <p className="text-gray-500">
          {isMetadataOnly ? (
            <>Generate video metadata/specifications for testing. <strong>Note:</strong> Actual video file generation requires FFmpeg. Select <strong>Actual Video File</strong> or <strong>Animated GIF</strong> for playable files.</>
          ) : (
            <>Generate actual playable video files (MP4, WebM) using FFmpeg. These are real video files you can play/download.</>
          )}
        </p>
      </div>

      {isMetadataOnly && (
        <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 dark:bg-blue-900/30 dark:border-blue-700">
          <p className="text-sm text-blue-700 dark:text-blue-400 flex items-center gap-2">
            <Film className="w-4 h-4" />
            <strong>Video formats (MP4, AVI, MOV, etc.)</strong> require FFmpeg for actual file generation. 
            This tool generates metadata/specifications only. Select <strong>Actual Video File</strong>, <strong>Video File + Audio</strong>, or <strong>Animated GIF</strong> for actual playable files.
          </p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Output Type</label>
            <select value={videoType} onChange={(e) => setVideoType(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {videoTypes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>

          {videoType === 'gif' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-2">GIF Pattern</label>
                <select value={gifPattern} onChange={(e) => setGifPattern(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
                  {gifPatterns.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Width</label>
                  <input type="number" min="50" max="800" value={gifWidth} onChange={(e) => setGifWidth(parseInt(e.target.value) || 320)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Height</label>
                  <input type="number" min="50" max="600" value={gifHeight} onChange={(e) => setGifHeight(parseInt(e.target.value) || 240)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">FPS (Frames per Second)</label>
                <select value={gifFps} onChange={(e) => setGifFps(parseInt(e.target.value))} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
                  <option value={5}>5 FPS</option>
                  <option value={10}>10 FPS</option>
                  <option value={15}>15 FPS</option>
                  <option value={20}>20 FPS</option>
                  <option value={30}>30 FPS</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Duration</label>
                <select value={duration} onChange={(e) => setDuration(parseInt(e.target.value))} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
                  {durations.filter(d => d.id <= 10).map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
                <p className="text-xs text-gray-500 mt-1">Max 10s for GIF (file size)</p>
              </div>
            </>
          )}

          {(videoType === 'file' || videoType === 'file-with-audio') && (
            <>
              <div>
                <label className="block text-sm font-medium mb-2">Video Format</label>
                <select value={format} onChange={(e) => setFormat(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
                  {formats.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Video Pattern</label>
                <select value={videoPattern} onChange={(e) => setVideoPattern(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
                  {videoPatterns.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Resolution</label>
                <select value={resolution} onChange={(e) => setResolution(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
                  {resolutions.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Duration</label>
                  <select value={duration} onChange={(e) => setDuration(parseInt(e.target.value))} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
                    {durations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Bitrate</label>
                  <select value={videoBitrate} onChange={(e) => setVideoBitrate(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
                    <option value="500k">500 kbps</option>
                    <option value="1000k">1 Mbps</option>
                    <option value="2000k">2 Mbps</option>
                    <option value="5000k">5 Mbps</option>
                  </select>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Max 30s for server resources. Generation takes ~10-30 seconds.
              </p>
            </>
          )}

          {videoType === 'watermarked' && (
            <div>
              <label className="block text-sm font-medium mb-2">Watermark Text</label>
              <input type="text" value={watermarkText} onChange={(e) => setWatermarkText(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700" />
            </div>
          )}

          {videoType === 'file' && <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">✓ No audio track (smaller file)</p>}
          {videoType === 'file-with-audio' && <p className="text-xs text-blue-600 dark:text-blue-400 flex items-center gap-1">🔊 Includes silent audio track (better compatibility)</p>}

          <button onClick={generate} disabled={loading} className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium flex items-center justify-center gap-2">
            {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
            {isActualFile ? 'Generate Video File' : 'Generate Metadata'}
          </button>
        </div>

        <div className="space-y-4">
          {/* Preview for actual files */}
          {isActualFile && previewUrl && (
            <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border">
              <div className="flex items-center gap-4 mb-3">
                <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Preview: {result?.filename} • {result?.resolution?.label || result?.width}x{result?.height} • {result?.fps} FPS • {result?.duration?.formatted} • {result?.bitrate}
                </div>
              </div>
              {(result?.mimeType === 'image/gif' || result?.mimeType === 'video/mp4' || result?.mimeType === 'video/webm') && (
                <>
                  {result?.mimeType === 'image/gif' ? (
                    <img 
                      src={previewUrl} 
                      alt="Generated GIF preview" 
                      className="max-w-full h-auto rounded border"
                      style={{ imageRendering: 'pixelated' }}
                    />
                  ) : (
                    <video 
                      src={previewUrl} 
                      controls 
                      className="max-w-full h-auto rounded border"
                      style={{ maxHeight: '400px' }}
                    />
                  )}
                </>
              )}
            </div>
          )}

          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">Generated Output</label>
            <div className="flex items-center gap-2">
              {/* Format Toggle for metadata */}
              {isMetadataOnly && (
                <div className="flex rounded-lg border bg-gray-100 dark:bg-gray-700 p-1">
                  <button
                    onClick={() => setOutputFormat('json')}
                    className={`px-3 py-1.5 text-sm rounded ${outputFormat === 'json' ? 'bg-blue-500 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                  >
                    <FileJson className="w-4 h-4 inline-block mr-1" /> JSON
                  </button>
                  <button
                    onClick={() => setOutputFormat('text')}
                    className={`px-3 py-1.5 text-sm rounded ${outputFormat === 'text' ? 'bg-blue-500 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                  >
                    <FileText className="w-4 h-4 inline-block mr-1" /> Text
                  </button>
                </div>
              )}
              <button onClick={handleCopy} disabled={!result} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"><Copy className="w-4 h-4" /></button>
              <button onClick={handleDownload} disabled={!result} className={`p-2 rounded-lg ${isActualFile ? 'bg-blue-500 text-white hover:bg-blue-600' : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'} disabled:opacity-50 flex items-center gap-1`}>
                <Download className="w-4 h-4" />
                {isActualFile && <span className="text-xs">{result?.mimeType?.includes('gif') ? 'GIF' : 'Video'}</span>}
              </button>
            </div>
          </div>
          <textarea 
            value={displayContent} 
            readOnly 
            placeholder="Generated data will appear here..." 
            className="w-full h-80 p-4 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 font-mono text-sm resize-none" 
          />
        </div>
      </div>

      {copied && <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">Copied!</div>}
    </div>
  );
}

export default VideoGenerator;