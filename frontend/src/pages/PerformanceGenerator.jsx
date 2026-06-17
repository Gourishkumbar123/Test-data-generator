import React, { useState } from 'react';
import { Copy, Download, RefreshCw } from 'lucide-react';

const API_URL = '/api/performance';

const toolTypes = [
  { id: 'jmeter', name: 'JMeter' },
  { id: 'locust', name: 'Locust' },
  { id: 'gatling', name: 'Gatling' },
  { id: 'loadrunner', name: 'LoadRunner' },
];

function PerformanceGenerator({ onGenerate }) {
  const [toolType, setToolType] = useState('jmeter');
  const [count, setCount] = useState(100);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/${toolType}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count }),
      });
      const data = await response.json();
      if (data.success) {
        const content = typeof data.data === 'string' ? data.data : JSON.stringify(data.data, null, 2);
        setResult(content);
        onGenerate({ title: `Performance Data: ${toolType}`, content });
      }
    } catch (error) {
      console.error('Generation failed:', error);
    }
    setLoading(false);
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadData = () => {
    const blob = new Blob([result], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${toolType}_data_${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Performance Testing Data Generator</h2>
        <p className="text-gray-500">Generate test data for JMeter, Locust, Gatling, and LoadRunner performance testing tools</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Testing Tool</label>
            <select value={toolType} onChange={(e) => setToolType(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {toolTypes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Number of Records</label>
            <select value={count} onChange={(e) => setCount(parseInt(e.target.value))} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              <option value="10">10 records</option>
              <option value="100">100 records</option>
              <option value="1000">1,000 records</option>
              <option value="10000">10,000 records</option>
            </select>
          </div>
          <button onClick={generate} disabled={loading} className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium flex items-center justify-center gap-2">
            {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
            Generate
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">Generated Data</label>
            <div className="flex gap-2">
              <button onClick={copyToClipboard} disabled={!result} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"><Copy className="w-4 h-4" /></button>
              <button onClick={downloadData} disabled={!result} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"><Download className="w-4 h-4" /></button>
            </div>
          </div>
          <textarea value={result || ''} readOnly placeholder="Generated data will appear here..." className="w-full h-80 p-4 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 font-mono text-sm resize-none" />
        </div>
      </div>

      {copied && <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">Copied!</div>}
    </div>
  );
}

export default PerformanceGenerator;
