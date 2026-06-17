import React, { useState } from 'react';
import { Copy, Download, RefreshCw } from 'lucide-react';

const API_URL = '/api/personal';

const countries = [
  { code: 'US', name: 'United States' },
  { code: 'UK', name: 'United Kingdom' },
  { code: 'India', name: 'India' },
  { code: 'Germany', name: 'Germany' },
  { code: 'France', name: 'France' },
  { code: 'Spain', name: 'Spain' },
  { code: 'Japan', name: 'Japan' },
  { code: 'China', name: 'China' },
  { code: 'Brazil', name: 'Brazil' },
  { code: 'Russia', name: 'Russia' },
  { code: 'UAE', name: 'UAE' },
  { code: 'Australia', name: 'Australia' },
];

function PersonalGenerator({ onGenerate }) {
  const [country, setCountry] = useState('US');
  const [count, setCount] = useState(1);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count, country }),
      });
      const data = await response.json();
      if (data.success) {
        setResult(data.data);
        onGenerate({ title: `Personal Info: ${country}`, content: JSON.stringify(data.data, null, 2) });
      }
    } catch (error) {
      console.error('Generation failed:', error);
    }
    setLoading(false);
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(JSON.stringify(result, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `personal_info_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Personal Information Generator</h2>
        <p className="text-gray-500">Generate realistic personal data including names, DOB, gender, and nationality</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Country</label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700"
            >
              {countries.map((c) => (
                <option key={c.code} value={c.code}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Number of Records</label>
            <input
              type="number"
              min="1"
              max="100"
              value={count}
              onChange={(e) => setCount(parseInt(e.target.value) || 1)}
              className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700"
            />
          </div>

          <button
            onClick={generate}
            disabled={loading}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium flex items-center justify-center gap-2"
          >
            {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : null}
            Generate
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">Generated Output</label>
            <div className="flex gap-2">
              <button onClick={copyToClipboard} disabled={!result} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50">
                <Copy className="w-4 h-4" />
              </button>
              <button onClick={downloadJson} disabled={!result} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
          <textarea
            value={result ? JSON.stringify(result, null, 2) : ''}
            readOnly
            placeholder="Generated data will appear here..."
            className="w-full h-80 p-4 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 font-mono text-sm resize-none"
          />
        </div>
      </div>

      {copied && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">Copied!</div>
      )}
    </div>
  );
}

export default PersonalGenerator;
