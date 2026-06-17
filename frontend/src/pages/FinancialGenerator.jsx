import React, { useState } from 'react';
import { Copy, Download, RefreshCw, AlertTriangle } from 'lucide-react';

const API_URL = '/api/financial';

const cardTypes = [
  { id: 'random', name: 'Random' },
  { id: 'Visa', name: 'Visa' },
  { id: 'Mastercard', name: 'Mastercard' },
  { id: 'Amex', name: 'American Express' },
  { id: 'RuPay', name: 'RuPay' },
];

const bankCountries = [
  { code: 'US', name: 'United States' },
  { code: 'India', name: 'India' },
  { code: 'UK', name: 'United Kingdom' },
  { code: 'Germany', name: 'Germany' },
  { code: 'Singapore', name: 'Singapore' },
  { code: 'UAE', name: 'UAE' },
];

function FinancialGenerator({ onGenerate }) {
  const [activeTab, setActiveTab] = useState('card');
  const [cardType, setCardType] = useState('random');
  const [count, setCount] = useState(1);
  const [bankCountry, setBankCountry] = useState('US');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateCard = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/card`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: cardType, count }),
      });
      const data = await response.json();
      if (data.success) {
        setResult(data.data);
        onGenerate({ title: `Card: ${cardType}`, content: JSON.stringify(data.data, null, 2) });
      }
    } catch (error) {
      console.error('Generation failed:', error);
    }
    setLoading(false);
  };

  const generateBank = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/bank-account`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ country: bankCountry, count }),
      });
      const data = await response.json();
      if (data.success) {
        setResult(data.data);
        onGenerate({ title: `Bank: ${bankCountry}`, content: JSON.stringify(data.data, null, 2) });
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
        <h2 className="text-2xl font-bold mb-2">Financial Test Data Generator</h2>
        <p className="text-gray-500">Generate credit cards, bank accounts, UPI IDs for testing purposes only</p>
      </div>

      <div className={`p-4 rounded-lg ${darkMode ? 'bg-yellow-900/30 border-yellow-700' : 'bg-yellow-50 border-yellow-200'} border flex items-center gap-3`}>
        <AlertTriangle className="w-5 h-5 text-yellow-600" />
        <p className="text-sm text-yellow-700 dark:text-yellow-400">
          <strong>Testing Only:</strong> All generated financial data is for software testing purposes only. Not valid for actual financial transactions.
        </p>
      </div>

      <div className="flex gap-2 border-b">
        <button onClick={() => setActiveTab('card')} className={`px-4 py-2 font-medium border-b-2 ${activeTab === 'card' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500'}`}>
          Credit/Debit Cards
        </button>
        <button onClick={() => setActiveTab('bank')} className={`px-4 py-2 font-medium border-b-2 ${activeTab === 'bank' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500'}`}>
          Bank Accounts
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {activeTab === 'card' ? (
            <>
              <div>
                <label className="block text-sm font-medium mb-2">Card Type</label>
                <select value={cardType} onChange={(e) => setCardType(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
                  {cardTypes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Count</label>
                <input type="number" min="1" max="10" value={count} onChange={(e) => setCount(parseInt(e.target.value) || 1)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700" />
              </div>
              <button onClick={generateCard} disabled={loading} className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium flex items-center justify-center gap-2">
                {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
                Generate Card
              </button>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium mb-2">Country</label>
                <select value={bankCountry} onChange={(e) => setBankCountry(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
                  {bankCountries.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
                </select>
              </div>
              <button onClick={generateBank} disabled={loading} className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium flex items-center justify-center gap-2">
                {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
                Generate Bank Account
              </button>
            </>
          )}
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

export default FinancialGenerator;
