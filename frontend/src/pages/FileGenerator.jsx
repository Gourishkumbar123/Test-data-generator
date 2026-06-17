import React, { useState } from 'react';
import { Download, RefreshCw } from 'lucide-react';

const API_URL = '/api/files';

const fileTypes = [
  { id: 'txt', name: 'TXT (Text)', endpoint: '/txt' },
  { id: 'csv', name: 'CSV (Spreadsheet)', endpoint: '/csv' },
  { id: 'json', name: 'JSON', endpoint: '/json' },
  { id: 'xml', name: 'XML', endpoint: '/xml' },
  { id: 'yaml', name: 'YAML', endpoint: '/yaml' },
  { id: 'sql', name: 'SQL', endpoint: '/sql' },
  { id: 'log', name: 'LOG', endpoint: '/log' },
  { id: 'pdf', name: 'PDF', endpoint: '/pdf' },
  { id: 'docx', name: 'DOCX (Word)', endpoint: '/docx' },
  { id: 'xlsx', name: 'XLSX (Excel)', endpoint: '/xlsx' },
];

const dataTypes = [
  { id: 'users', name: 'Users' },
  { id: 'products', name: 'Products' },
  { id: 'orders', name: 'Orders' },
  { id: 'transactions', name: 'Transactions' },
  { id: 'employees', name: 'Employees' },
];

function FileGenerator({ onGenerate, onCopy, onDownload }) {
  const [fileType, setFileType] = useState('csv');
  const [dataType, setDataType] = useState('users');
  const [count, setCount] = useState(10);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const selectedType = fileTypes.find(t => t.id === fileType);
      const response = await fetch(`${API_URL}${selectedType.endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: dataType, count }),
      });
      const data = await response.json();
      if (data.success) {
        setResult(data);
        onGenerate({ title: `${fileType.toUpperCase()} File: ${dataType}`, content: data.content || JSON.stringify(data.data, null, 2) });
      }
    } catch (error) {
      console.error('Generation failed:', error);
    }
    setLoading(false);
  };

  const downloadFile = () => {
    if (!result) return;
    
    let content = result.content;
    let mimeType = result.mimeType || 'text/plain';
    let filename = result.filename;
    
    if (result.isBase64 && content) {
      const byteCharacters = atob(content);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      content = byteArray;
    }
    
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">File Generator</h2>
        <p className="text-gray-500">Generate TXT, CSV, JSON, XML, YAML, SQL, LOG, PDF, DOCX, and XLSX files</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">File Type</label>
            <select value={fileType} onChange={(e) => setFileType(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {fileTypes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Data Type</label>
            <select value={dataType} onChange={(e) => setDataType(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {dataTypes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Number of Records</label>
            <input type="number" min="1" max="10000" value={count} onChange={(e) => setCount(parseInt(e.target.value) || 10)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700" />
          </div>
          <button onClick={generate} disabled={loading} className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium flex items-center justify-center gap-2">
            {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
            Generate File
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">Preview</label>
            {result && <button onClick={downloadFile} className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium flex items-center gap-2">
              <Download className="w-4 h-4" /> Download {fileType.toUpperCase()}
            </button>}
          </div>
          <textarea value={result?.content ? (result.content.length > 5000 ? result.content.substring(0, 5000) + '\n\n... (truncated)' : result.content) : ''} readOnly placeholder="Generated file content preview will appear here..." className="w-full h-80 p-4 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 font-mono text-sm resize-none" />
          {result?.recordCount && <p className="text-sm text-gray-500">{result.recordCount} records generated</p>}
        </div>
      </div>
    </div>
  );
}

export default FileGenerator;
