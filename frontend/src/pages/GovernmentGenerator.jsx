import React, { useState } from 'react';
import { Copy, Download, RefreshCw, AlertTriangle, FileJson, FileText } from 'lucide-react';
import { formatAsText, copyData, downloadData } from '../lib/formatters';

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
  const [format, setFormat] = useState('json');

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
        onGenerate({ 
          title: `Gov ID: ${idType}`, 
          content: format === 'text' ? formatAsText(data.data, 'government') : JSON.stringify(data.data, null, 2) 
        });
      }
    } catch (error) {
      console.error('Generation failed:', error);
    }
    setLoading(false);
  };

  const handleCopy = async () => {
    await copyData(result, format, 'government');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    downloadData(result, `gov_id_${idType}_${Date.now()}`, format, 'government');
  };

  const displayContent = result ? (format === 'text' ? formatAsText(result, 'government') : JSON.stringify(result, null, 2)) : '';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Government ID Generator</h2>
        <p className="text-gray-500">Generate sample government ID formats for testing purposes only</p>
      </div>

      <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200 dark:bg-yellow-900/30 dark:border-yellow-700 flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-yellow-600" />
        <p className="text-sm text-yellow-700 dark:text-yellow-400">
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
            <div className="flex items-center gap-2">
              {/* Format Toggle */}
              <div className="flex rounded-lg border bg-gray-100 dark:bg-gray-700 p-1">
                <button
                  onClick={() => setFormat('json')}
                  className={`px-3 py-1.5 text-sm rounded ${format === 'json' ? 'bg-blue-500 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                >
                  <FileJson className="w-4 h-4 inline-block mr-1" /> JSON
                </button>
                <button
                  onClick={() => setFormat('text')}
                  className={`px-3 py-1.5 text-sm rounded ${format === 'text' ? 'bg-blue-500 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                >
                  <FileText className="w-4 h-4 inline-block mr-1" /> Text
                </button>
              </div>
              <button onClick={handleCopy} disabled={!result} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"><Copy className="w-4 h-4" /></button>
              <button onClick={handleDownload} disabled={!result} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"><Download className="w-4 h-4" /></button>
            </div>
          </div>
          <textarea value={displayContent} readOnly placeholder="Generated data will appear here..." className="w-full h-80 p-4 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 font-mono text-sm resize-none" />
        </div>
      </div>

      {copied && <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">Copied!</div>}
    </div>
  );
}

export default GovernmentGenerator;