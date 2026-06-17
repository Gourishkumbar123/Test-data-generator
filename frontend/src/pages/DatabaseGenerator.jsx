import React, { useState } from 'react';
import { Copy, Download, RefreshCw } from 'lucide-react';

const API_URL = '/api/database';

const databases = [
  { id: 'mysql', name: 'MySQL' },
  { id: 'postgresql', name: 'PostgreSQL' },
  { id: 'sqlserver', name: 'SQL Server' },
  { id: 'oracle', name: 'Oracle' },
];

const tables = [
  { id: 'users', name: 'Users' },
  { id: 'products', name: 'Products' },
  { id: 'orders', name: 'Orders' },
  { id: 'employees', name: 'Employees' },
  { id: 'transactions', name: 'Transactions' },
  { id: 'inventory', name: 'Inventory' },
];

const formats = [
  { id: 'insert', name: 'INSERT Statements' },
  { id: 'create', name: 'CREATE TABLE' },
  { id: 'mixed', name: 'All (CREATE + INSERT)' },
];

function DatabaseGenerator({ onGenerate }) {
  const [database, setDatabase] = useState('mysql');
  const [table, setTable] = useState('users');
  const [count, setCount] = useState(10);
  const [format, setFormat] = useState('insert');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ database, table, count, format }),
      });
      const data = await response.json();
      if (data.success) {
        let content = '';
        if (format === 'create') {
          content = data.data.createTable;
        } else if (format === 'insert') {
          content = data.data.statements?.join('\n\n') || '';
        } else {
          content = `${data.data.createTable}\n\n-- INSERT Statements\n\n${data.data.insertStatements?.statements?.join('\n\n') || ''}`;
        }
        setResult(content);
        onGenerate({ title: `SQL: ${table}`, content });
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

  const downloadSql = () => {
    const blob = new Blob([result], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${table}_${Date.now()}.sql`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Database Test Data Generator</h2>
        <p className="text-gray-500">Generate SQL INSERT scripts, CREATE TABLE statements for MySQL, PostgreSQL, SQL Server, and Oracle</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Database</label>
            <select value={database} onChange={(e) => setDatabase(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {databases.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Table</label>
            <select value={table} onChange={(e) => setTable(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {tables.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Format</label>
            <select value={format} onChange={(e) => setFormat(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {formats.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Number of Records</label>
            <input type="number" min="1" max="10000" value={count} onChange={(e) => setCount(parseInt(e.target.value) || 10)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700" />
          </div>
          <button onClick={generate} disabled={loading} className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium flex items-center justify-center gap-2">
            {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
            Generate SQL
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">Generated SQL</label>
            <div className="flex gap-2">
              <button onClick={copyToClipboard} disabled={!result} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"><Copy className="w-4 h-4" /></button>
              <button onClick={downloadSql} disabled={!result} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"><Download className="w-4 h-4" /></button>
            </div>
          </div>
          <textarea value={result || ''} readOnly placeholder="Generated SQL will appear here..." className="w-full h-80 p-4 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 font-mono text-sm resize-none" />
        </div>
      </div>

      {copied && <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">Copied!</div>}
    </div>
  );
}

export default DatabaseGenerator;
