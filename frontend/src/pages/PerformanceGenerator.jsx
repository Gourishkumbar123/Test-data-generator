import React, { useState } from 'react';
import { Copy, Download, RefreshCw, FileJson, FileText, Code, Zap } from 'lucide-react';
import { formatAsText, copyData, downloadData } from '../lib/formatters';

const API_URL = '/api/performance';

const CURL_TIP = 'Tip: Use --data-raw or -d with JSON. Example: --data-raw \'{"field1":"","field2":"","count":100}\'';

const toolTypes = [
  { id: 'jmeter', name: 'JMeter (CSV)' },
  { id: 'locust', name: 'Locust (Python)' },
  { id: 'gatling', name: 'Gatling (Scala)' },
  { id: 'loadrunner', name: 'LoadRunner (C)' },
  { id: 'custom-jmeter', name: 'Custom JMeter CSV (Built-in)', description: 'username,password,email,firstName,lastName,age,city,country' },
  { id: 'custom-curl', name: 'Custom from cURL', description: 'Paste your curl command to auto-generate matching test data' },
];

// Custom JMeter CSV generator matching the user's curl format
function generateCustomJMeterCSV(count) {
  const firstNames = ['John', 'Jane', 'Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
  const cities = ['New York', 'London', 'Paris', 'Tokyo', 'Sydney', 'Berlin', 'Toronto', 'Singapore', 'Dubai', 'Mumbai'];
  const countries = ['USA', 'UK', 'France', 'Japan', 'Australia', 'Germany', 'Canada', 'Singapore', 'UAE', 'India'];
  
  const domains = ['test.com', 'example.com', 'demo.io', 'qa-app.com', 'staging.com'];
  
  const rows = [];
  rows.push('username,password,email,firstName,lastName,age,city,country');
  
  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];
    const country = countries[Math.floor(Math.random() * countries.length)];
    const age = Math.floor(Math.random() * 60) + 18;
    const username = `user${Math.floor(Math.random() * 10000)}`;
    const password = `pass${Math.floor(Math.random() * 10000)}`;
    const email = `${username}${Math.floor(Math.random() * 10000)}@${domains[Math.floor(Math.random() * domains.length)]}`;
    
    rows.push(`${username},${password},${email},${firstName},${lastName},${age},${city},${country}`);
  }
  
  return rows.join('\n');
}

// Parse curl command to extract data structure
function parseCurlCommand(curlCommand) {
  try {
    // Extract JSON body from curl --data-raw or -d
    const dataRawMatch = curlCommand.match(/--data-raw\s+["']({[\s\S]*?})["']/);
    const dataMatch = curlCommand.match(/-d\s+["']({[\s\S]*?})["']/);
    const dataMatch2 = curlCommand.match(/--data\s+["']({[\s\S]*?})["']/);
    
    let jsonStr = dataRawMatch?.[1] || dataMatch?.[1] || dataMatch2?.[1];
    
    if (!jsonStr) {
      // Try to find JSON in the command
      const jsonMatch = curlCommand.match(/\{[\s\S]*\}/);
      if (jsonMatch) jsonStr = jsonMatch[0];
    }
    
    if (jsonStr) {
      // Clean up escaped characters
      jsonStr = jsonStr.replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\\\/g, '\\');
      const parsed = JSON.parse(jsonStr);
      
      // Extract field names from the JSON
      const fields = Object.keys(parsed).filter(key => key !== 'count');
      
      return {
        fields,
        sampleData: parsed,
        hasCount: 'count' in parsed,
        count: parsed.count || 100
      };
    }
    
    // If no JSON found, try to parse form data
    const formMatch = curlCommand.match(/--data-raw\s+["']([^"']+)["']/);
    if (formMatch) {
      const formData = formMatch[1];
      const params = new URLSearchParams(formData);
      return {
        fields: Array.from(params.keys()),
        sampleData: Object.fromEntries(params),
        hasCount: false,
        count: 100
      };
    }
    
    return null;
  } catch (error) {
    console.error('Failed to parse curl:', error);
    return null;
  }
}

// Generate CSV from parsed curl structure
function generateFromCurlStructure(parsed, count) {
  if (!parsed || !parsed.fields || parsed.fields.length === 0) {
    return 'Error: Could not parse curl command. Please check the format.';
  }
  
  const { fields, sampleData } = parsed;
  const rows = [];
  
  // Header
  rows.push(fields.join(','));
  
  // Generate sample data generators based on field names
  const generators = {};
  fields.forEach(field => {
    const sample = sampleData[field];
    const fieldLower = field.toLowerCase();
    
    if (fieldLower.includes('email')) {
      generators[field] = () => `user${Math.floor(Math.random() * 10000)}@test.com`;
    } else if (fieldLower.includes('user') || fieldLower === 'username') {
      generators[field] = () => `user${Math.floor(Math.random() * 10000)}`;
    } else if (fieldLower.includes('pass') || fieldLower === 'password') {
      generators[field] = () => `pass${Math.floor(Math.random() * 10000)}`;
    } else if (fieldLower.includes('first') || fieldLower === 'fname') {
      generators[field] = () => ['John', 'Jane', 'Alice', 'Bob', 'Charlie'][Math.floor(Math.random() * 5)];
    } else if (fieldLower.includes('last') || fieldLower === 'lname') {
      generators[field] = () => ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones'][Math.floor(Math.random() * 5)];
    } else if (fieldLower.includes('age')) {
      generators[field] = () => Math.floor(Math.random() * 60) + 18;
    } else if (fieldLower.includes('city')) {
      generators[field] = () => ['New York', 'London', 'Paris', 'Tokyo', 'Sydney'][Math.floor(Math.random() * 5)];
    } else if (fieldLower.includes('country')) {
      generators[field] = () => ['USA', 'UK', 'France', 'Japan', 'Australia'][Math.floor(Math.random() * 5)];
    } else if (typeof sample === 'number') {
      generators[field] = () => Math.floor(Math.random() * 100);
    } else if (typeof sample === 'boolean') {
      generators[field] = () => Math.random() > 0.5 ? 'true' : 'false';
    } else {
      generators[field] = () => sample || `value${Math.floor(Math.random() * 1000)}`;
    }
  });
  
  for (let i = 0; i < count; i++) {
    const row = fields.map(field => {
      const value = generators[field]();
      // Escape commas and quotes in CSV
      if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
        return `"${value.replace(/"/g, '""')}"`;
      }
      return value;
    });
    rows.push(row.join(','));
  }
  
  return rows.join('\n');
}

function PerformanceGenerator({ onGenerate }) {
  const [toolType, setToolType] = useState('jmeter');
  const [count, setCount] = useState(100);
  const [curlCommand, setCurlCommand] = useState('');
  const [parsedCurl, setParsedCurl] = useState(null);
  const [parseError, setParseError] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [format, setFormat] = useState('text');

  const isCustomCurl = toolType === 'custom-curl';
  const isBuiltInCustom = toolType === 'custom-jmeter';

  const generate = async () => {
    setLoading(true);
    setParseError('');
    
    try {
      if (isBuiltInCustom) {
        const content = generateCustomJMeterCSV(count);
        setResult(content);
        onGenerate({ title: 'Custom JMeter CSV', content });
        setLoading(false);
        return;
      }
      
      if (isCustomCurl) {
        if (!curlCommand.trim()) {
          setParseError('Please paste a curl command');
          setLoading(false);
          return;
        }
        
        const parsed = parseCurlCommand(curlCommand);
        if (!parsed) {
          setParseError('Could not parse curl command. Make sure it contains JSON data (--data-raw or -d) with field names.');
          setLoading(false);
          return;
        }
        
        setParsedCurl(parsed);
        const generateCount = parsed.hasCount ? parsed.count : count;
        const content = generateFromCurlStructure(parsed, generateCount);
        setResult(content);
        onGenerate({ title: 'Custom cURL CSV', content });
        setLoading(false);
        return;
      }
      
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
      setParseError('Generation failed: ' + error.message);
    }
    setLoading(false);
  };

  const handleCopy = async () => {
    await copyData(result, format, toolType);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const ext = (isBuiltInCustom || isCustomCurl) ? 'csv' : (format === 'json' ? 'json' : 'txt');
    const blob = new Blob([result], { type: ext === 'json' ? 'application/json' : 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${toolType}_data_${Date.now()}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const displayContent = result || '';
  const isCustom = isBuiltInCustom || isCustomCurl;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Performance Testing Data Generator</h2>
        <p className="text-gray-500">Generate test data for JMeter, Locust, Gatling, LoadRunner, and custom formats</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Testing Tool</label>
            <select value={toolType} onChange={(e) => {
              setToolType(e.target.value);
              setResult(null);
              setParsedCurl(null);
              setParseError('');
              setCurlCommand('');
            }} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
              {toolTypes.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>

          {isCustomCurl && (
            <div className="space-y-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border">
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <Code className="w-4 h-4" /> Paste cURL Command
              </label>
              <textarea
                value={curlCommand}
                onChange={(e) => {
                  setCurlCommand(e.target.value);
                  setParseError('');
                  setParsedCurl(null);
                }}
                placeholder={`
curl --url "http://localhost:3000/api/performance/jmeter" \\
  -H "Content-Type: application/json" \\
  --data-raw '{"username":"","password":"","email":"","firstName":"","lastName":"","age":0,"city":"","country":"","count":100}'}
                `.trim()}
                className="w-full h-40 p-3 rounded-lg border bg-white dark:bg-gray-700 font-mono text-sm resize-none"
                rows="8"
              />
              
              {parsedCurl && (
                <div className="p-3 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-lg">
                  <p className="text-sm font-medium text-green-700 dark:text-green-400 mb-1">
                    <Zap className="w-4 h-4 inline mr-1" /> Parsed successfully!
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400 font-mono">
                    Fields detected: {parsedCurl.fields.join(', ')} 
                    {parsedCurl.hasCount && ` (count: ${parsedCurl.count})`}
                  </p>
                </div>
              )}
              
              {parseError && (
                <div className="p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-lg">
                  <p className="text-sm text-red-700 dark:text-red-400">{parseError}</p>
                  <p className="text-xs text-red-600 dark:text-red-400 mt-1">{CURL_TIP}</p>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium mb-2">Number of Records (if not in curl)</label>
                <select value={count} onChange={(e) => setCount(parseInt(e.target.value))} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
                  <option value="10">10 records</option>
                  <option value="100">100 records</option>
                  <option value="1000">1,000 records</option>
                  <option value="10000">10,000 records</option>
                </select>
              </div>
            </div>
          )}

          {!isCustomCurl && !isBuiltInCustom && (
            <div>
              <label className="block text-sm font-medium mb-2">Number of Records</label>
              <select value={count} onChange={(e) => setCount(parseInt(e.target.value))} className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700">
                <option value="10">10 records</option>
                <option value="100">100 records</option>
                <option value="1000">1,000 records</option>
                <option value="10000">10,000 records</option>
              </select>
            </div>
          )}

          {isBuiltInCustom && (
            <p className="text-xs text-blue-600 dark:text-blue-400">
              Generates CSV: username,password,email,firstName,lastName,age,city,country
            </p>
          )}

          <button onClick={generate} disabled={loading} className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium flex items-center justify-center gap-2">
            {loading && <RefreshCw className="w-5 h-5 animate-spin" />}
            Generate
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium">Generated Output</label>
            <div className="flex items-center gap-2">
              {!isCustom && (
                <div className="flex rounded-lg border bg-gray-100 dark:bg-gray-700 p-1">
                  <button
                    onClick={() => setFormat('text')}
                    className={`px-3 py-1.5 text-sm rounded ${format === 'text' ? 'bg-blue-500 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                  >
                    <FileText className="w-4 h-4 inline-block mr-1" /> Text/CSV
                  </button>
                  <button
                    onClick={() => setFormat('json')}
                    className={`px-3 py-1.5 text-sm rounded ${format === 'json' ? 'bg-blue-500 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                  >
                    <FileJson className="w-4 h-4 inline-block mr-1" /> JSON
                  </button>
                </div>
              )}
              <button onClick={handleCopy} disabled={!result} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"><Copy className="w-4 h-4" /></button>
              <button onClick={handleDownload} disabled={!result} className="p-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 flex items-center gap-1">
                <Download className="w-4 h-4" />
                <span className="text-xs">{isCustom ? 'CSV' : format.toUpperCase()}</span>
              </button>
            </div>
          </div>
          <textarea 
            value={displayContent} 
            readOnly 
            placeholder="Generated data will appear here..." 
            className="w-full h-80 p-4 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 font-mono text-sm resize-none" 
          />
        </div>
      </div>

      {copied && <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg">Copied!</div>}
    </div>
  );
}

export default PerformanceGenerator;