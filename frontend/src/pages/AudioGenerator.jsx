import React, { useState } from 'react';
import { Download, RefreshCw } from 'lucide-react';

const API_URL = '/api/audio';

const audioTypes = [
  { id: 'metadata', name: 'Audio Metadata' },
  { id: 'silent', name: 'Silent Audio (WAV)' },
  { id: 'test-tone', name: 'Test Tone (WAV)' },
];

const formats = [
  { id: 'mp3', name: 'MP3' },
  { id: 'wav', name: 'WAV' },
  { id: 'aac', name: 'AAC' },
  { id: 'flac', name: 'FLAC' },
  { id: 'ogg', name: 'OGG' },
  { id: 'm4a', name: 'M4A' },
];

const durations = [
  { id: 5, name: '5 seconds' },
  { id: 30, name: '30 seconds' },
  { id: 60, name: '1 minute' },
  { id: 300, name: '5 minutes' },
];

function AudioGenerator({ onGenerate }) {
  const [audioType, setAudioType] = useState('metadata');
  const [format, setFormat] = useState('mp3');
  const [duration, setDuration] = useState(30);
  const [frequency, setFrequency] = useState(440);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      let endpoint = '';
      let body = {};
      
      switch (audioType) {
        case 'metadata':
          endpoint = '/metadata';
          body = { format, duration, sampleRate: 44100, channels: 2, bitrate: 128 };
          break;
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
        onGenerate({ title: `Audio: ${audioType}`, content: JSON.stringify(data.data || data, null, 2) });
      }
    } catch (error) {
      console.error('Generation failed:', error);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Audio File Generator</h2>
        <p className="text-gray-500">Generate sample audio files, test tones, and silent audio for testing</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Audio Type</label>
            <select value={audioType} onChange={(e) => setAudioType(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {audioTypes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          {audioType === 'metadata' && (
            <div>
              <label className="block text-sm font-medium mb-2">Format</label>
              <select value={format} onChange={(e) => setFormat(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
                {formats.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
              </select>
            </div>
          )}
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
            Generate
          </button>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium">Generated Output</label>
          <textarea value={result ? JSON.stringify(result.data || result, null, 2) : ''} readOnly placeholder="Generated data will appear here..." className="w-full h-80 p-4 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 font-mono text-sm resize-none" />
        </div>
      </div>
    </div>
  );
}

export default AudioGenerator;
