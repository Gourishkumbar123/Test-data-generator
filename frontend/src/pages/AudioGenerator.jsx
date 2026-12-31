import React, { useState, useRef } from 'react';
import { Copy, Download, RefreshCw, Play, Pause, Volume2, VolumeX, FileJson, FileText, Music } from 'lucide-react';
import { formatAsText, copyData, downloadData } from '../lib/formatters';

const API_URL = '/api/audio';

const audioTypes = [
  { id: 'silent', name: 'Silent Audio (WAV)' },
  { id: 'test-tone', name: 'Test Tone (WAV)' },
];

const durations = [
  { id: 5, name: '5 seconds' },
  { id: 30, name: '30 seconds' },
  { id: 60, name: '1 minute' },
  { id: 300, name: '5 minutes' },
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

function AudioGenerator({ onGenerate }) {
  const [audioType, setAudioType] = useState('silent');
  const [duration, setDuration] = useState(30);
  const [frequency, setFrequency] = useState(440);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [outputFormat, setOutputFormat] = useState('json');
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const audioRef = useRef(null);
  const objectUrlRef = useRef(null);

  const generate = async () => {
    setLoading(true);
    try {
      let endpoint = '';
      let body = {};
      
      switch (audioType) {
        case 'silent':
          endpoint = '/silent';
          body = { duration, sampleRate: 44100, channels: 2 };
          break;
        case 'test-tone':
          endpoint = '/test-tone';
          body = { duration: Math.min(duration, 10), frequency, sampleRate: 44100, channels: 2 };
          break;
      }
      
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (data.success) {
        setResult(data);
        const displayData = data.data || data;
        onGenerate({ 
          title: `Audio: ${audioType}`, 
          content: outputFormat === 'text' ? formatAsText(displayData, 'audio') : JSON.stringify(displayData, null, 2) 
        });
        
        // Create audio object URL for playback if base64 content exists
        if (data.content && data.mimeType) {
          if (objectUrlRef.current) {
            URL.revokeObjectURL(objectUrlRef.current);
          }
          const blob = base64ToBlob(data.content, data.mimeType);
          objectUrlRef.current = URL.createObjectURL(blob);
          if (audioRef.current) {
            audioRef.current.src = objectUrlRef.current;
            audioRef.current.load();
          }
        }
      }
    } catch (error) {
      console.error('Generation failed:', error);
    }
    setLoading(false);
  };

  const handleCopy = async () => {
    const displayData = result?.data || result;
    await copyData(displayData, outputFormat, 'audio');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const displayData = result?.data || result;
    
    // If we have actual audio content (base64), download as audio file
    if (result?.content && result?.mimeType && result?.filename) {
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
      // Otherwise download as JSON/text
      downloadData(displayData, `audio_${audioType}_${Date.now()}`, outputFormat, 'audio');
    }
  };

  const handlePlayPause = () => {
    if (!audioRef.current || !objectUrlRef.current) return;
    
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().catch(err => console.error('Playback failed:', err));
      setPlaying(true);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const handleAudioEnded = () => {
    setPlaying(false);
  };

  const displayData = result?.data || result;
  const displayContent = displayData ? (outputFormat === 'text' ? formatAsText(displayData, 'audio') : JSON.stringify(displayData, null, 2)) : '';
  const hasAudioFile = result?.content && result?.mimeType;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Music className="w-6 h-6 text-blue-500" />
          Audio File Generator
        </h2>
        <p className="text-gray-500">Generate actual WAV audio files (silent or test tones) for testing</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Audio Type</label>
            <select value={audioType} onChange={(e) => setAudioType(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {audioTypes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Duration</label>
            <select value={duration} onChange={(e) => setDuration(parseInt(e.target.value))} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {durations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          {audioType === 'test-tone' && (
            <div>
              <label className="block text-sm font-medium mb-2">Frequency (Hz)</label>
              <input type="number" value={frequency} onChange={(e) => setFrequency(parseInt(e.target.value) || 440)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700" />
              <p className="text-xs text-gray-500 mt-1">Common: 440 (A4), 1000, 2000</p>
            </div>
          )}
          <button onClick={generate} disabled={loading} className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium flex items-center justify-center gap-2">
            {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
            Generate Audio
          </button>
        </div>

        <div className="space-y-4">
          {/* Audio Player */}
          {hasAudioFile && (
            <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border">
              <div className="flex items-center gap-4 mb-3">
                <div className="flex items-center gap-2">
                  <button onClick={handlePlayPause} className="p-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600" aria-label={playing ? 'Pause' : 'Play'}>
                    {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-gray-500" />
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={volume}
                      onChange={handleVolumeChange}
                      className="w-24 accent-blue-500"
                    />
                    <VolumeX className="w-4 h-4 text-gray-500" />
                  </div>
                </div>
                <div className="flex-1 text-sm text-gray-600 dark:text-gray-400">
                  {result.filename} • {result.duration?.formatted || `${result.duration?.seconds}s`} • {result.sampleRate}Hz • {result.channels}
                </div>
              </div>
              <audio
                ref={audioRef}
                onEnded={handleAudioEnded}
                onError={(e) => console.error('Audio error:', e)}
              />
            </div>
          )}

          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">Generated Output</label>
            <div className="flex items-center gap-2">
              {/* Format Toggle for metadata (only shown if no audio file) */}
              {!hasAudioFile && (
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
              <button onClick={handleCopy} disabled={!displayData} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"><Copy className="w-4 h-4" /></button>
              <button onClick={handleDownload} disabled={!result} className="p-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 flex items-center gap-1">
                <Download className="w-4 h-4" />
                <span className="text-xs">WAV File</span>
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

export default AudioGenerator;