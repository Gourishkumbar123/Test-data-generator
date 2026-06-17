import React, { useState } from 'react';
import { Copy, RefreshCw, AlertTriangle } from 'lucide-react';

const API_URL = '/api/government';

const idTypes = [
  { id: 'pan', name: 'PAN Card (India)' },
  { id: 'aadhaar', name: 'Aadhaar Card (India)' },
  { id: 'passport', name: 'Passport' },
  { id: 'driving_license', name: 'Driving License' },
  { id: 'voter_id', name: 'Voter ID (India)' },
  { id: 'gstin', name: 'GSTIN (India)' },
];

function GovernmentGenerator({ onGenerate }) {
  const [idType, setIdType] = useState('pan');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: idType }),
      });
      const data = await response.json();
      if (data.success) {
        setResult(data.data);
        onGenerate({ title: `Gov ID: ${idType}`, content: JSON.stringify(data.data, null, 2) });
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

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Government ID Generator</h2>
        <p className="text-gray-500">Generate sample government ID formats for testing purposes only</p>
      </div>

      <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200 flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-yellow-600" />
        <p className="text-sm text-yellow-700">
          <strong>Disclaimer:</strong> This is artificially generated test data for software testing purposes only. NOT a valid government-issued identification document.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">ID Type</label>
            <select value={idType} onChange={(e) => setIdType(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {idTypes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <button onClick={generate} disabled={loading} className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium flex items-center justify-center gap-2">
            {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
            Generate
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">Generated Output</label>
            <button onClick={copyToClipboard} disabled={!result} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"><Copy className="w-4 h-4" /></button>
          </div>
          <textarea value={result ? JSON.stringify(result, null, 2) : ''} readOnly placeholder="Generated data will appear here..." className="w-full h-80 p-4 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 font-mono text-sm resize-none" />
        </div>
      </div>

      {copied && <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">Copied!</div>}
    </div>
  );
}

export default GovernmentGenerator;
