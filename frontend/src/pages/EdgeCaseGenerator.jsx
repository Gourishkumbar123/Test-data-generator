import React, { useState } from 'react';
import { Copy, Download, RefreshCw, AlertTriangle } from 'lucide-react';

const API_URL = '/api/edge-case';

function EdgeCaseGenerator({ onGenerate }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      const data = await response.json();
      if (data.success) {
        const content = JSON.stringify(data.data, null, 2);
        setResult(content);
        onGenerate({ title: 'Edge Case Data', content });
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

  const downloadJson = () => {
    const blob = new Blob([result], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `edge_cases_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Edge Case Data Generator</h2>
        <p className="text-gray-500">Generate edge case data for negative testing: SQL injection, XSS, boundary values, Unicode, and more</p>
      </div>

      <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm text-yellow-700">
            <strong>For Testing Only:</strong> This data is generated for negative testing purposes only. Includes SQL injection samples, XSS payloads, boundary values, Unicode characters, and invalid formats. Use responsibly.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <p className="text-sm text-gray-500">
            Generate comprehensive edge case data including:
          </p>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            <li>Empty and null values</li>
            <li>Maximum/minimum length strings</li>
            <li>SQL injection samples</li>
            <li>XSS payload samples</li>
            <li>Invalid formats (email, URL, phone)</li>
            <li>Boundary values (integers, floats)</li>
            <li>Unicode characters and emojis</li>
            <li>Special characters</li>
          </ul>
          <button onClick={generate} disabled={loading} className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium flex items-center justify-center gap-2">
            {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
            Generate Edge Cases
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">Generated Output</label>
            <div className="flex gap-2">
              <button onClick={copyToClipboard} disabled={!result} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"><Copy className="w-4 h-4" /></button>
              <button onClick={downloadJson} disabled={!result} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"><Download className="w-4 h-4" /></button>
            </div>
          </div>
          <textarea value={result || ''} readOnly placeholder="Generated edge case data will appear here..." className="w-full h-80 p-4 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 font-mono text-sm resize-none" />
        </div>
      </div>

      {copied && <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">Copied!</div>}
    </div>
  );
}

export default EdgeCaseGenerator;
