import React, { useState } from 'react';
import { Copy, Download, RefreshCw } from 'lucide-react';

const API_URL = '/api/api-payload';

const payloadTypes = [
  { id: 'json', name: 'JSON Payload' },
  { id: 'json-large', name: 'Large JSON' },
  { id: 'xml', name: 'XML Payload' },
  { id: 'graphql', name: 'GraphQL Query' },
  { id: 'soap', name: 'SOAP Request' },
  { id: 'rest', name: 'REST API Example' },
  { id: 'invalid', name: 'Invalid Payloads' },
  { id: 'edge-cases', name: 'Edge Case Payloads' },
];

function ApiPayloadGenerator({ onGenerate }) {
  const [payloadType, setPayloadType] = useState('json');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      let endpoint = '';
      let body = {};
      
      switch (payloadType) {
        case 'json':
          endpoint = '/json';
          body = { type: 'user', depth: 3, arraySize: 3, includeNested: true, includeArrays: true };
          break;
        case 'json-large':
          endpoint = '/json/large';
          body = { recordCount: 100, type: 'user' };
          break;
        case 'xml':
          endpoint = '/xml';
          body = { type: 'user', count: 5 };
          break;
        case 'graphql':
          endpoint = '/graphql';
          body = { operationType: 'query', includeVariables: true };
          break;
        case 'soap':
          endpoint = '/soap';
          body = { service: 'UserService', action: 'GetUser' };
          break;
        case 'rest':
          endpoint = '/rest';
          body = { method: 'GET', endpoint: '/api/users' };
          break;
        case 'invalid':
          endpoint = '/invalid';
          break;
        case 'edge-cases':
          endpoint = '/edge-cases';
          break;
      }
      
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (data.success) {
        const content = typeof data.data === 'string' ? data.data : JSON.stringify(data.data, null, 2);
        setResult(content);
        onGenerate({ title: `API Payload: ${payloadType}`, content });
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

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">API Payload Generator</h2>
        <p className="text-gray-500">Generate JSON, XML, GraphQL, SOAP payloads and edge case data for API testing</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Payload Type</label>
            <select value={payloadType} onChange={(e) => setPayloadType(e.target.value)} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {payloadTypes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <button onClick={generate} disabled={loading} className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium flex items-center justify-center gap-2">
            {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
            Generate
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">Generated Payload</label>
            <button onClick={copyToClipboard} disabled={!result} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"><Copy className="w-4 h-4" /></button>
          </div>
          <textarea value={result || ''} readOnly placeholder="Generated payload will appear here..." className="w-full h-80 p-4 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 font-mono text-sm resize-none" />
        </div>
      </div>

      {copied && <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">Copied!</div>}
    </div>
  );
}

export default ApiPayloadGenerator;
