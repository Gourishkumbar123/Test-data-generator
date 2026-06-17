import React, { useState } from 'react';
import { Copy, Download, RefreshCw, AlertCircle } from 'lucide-react';

const API_URL = '/api/text';

const textTypes = [
  { id: 'random_word', name: 'Single Word' },
  { id: 'random_words', name: 'Multiple Words' },
  { id: 'random_sentence', name: 'Sentence' },
  { id: 'random_sentences', name: 'Sentences' },
  { id: 'random_paragraph', name: 'Paragraph' },
  { id: 'random_paragraphs', name: 'Paragraphs' },
  { id: 'lorem_ipsum', name: 'Lorem Ipsum' },
  { id: 'username', name: 'Username' },
  { id: 'usernames', name: 'Usernames' },
  { id: 'display_name', name: 'Display Name' },
  { id: 'display_names', name: 'Display Names' },
  { id: 'company_name', name: 'Company Name' },
  { id: 'company_names', name: 'Company Names' },
  { id: 'email', name: 'Email Address' },
  { id: 'emails', name: 'Email Addresses' },
  { id: 'password', name: 'Password' },
  { id: 'passwords', name: 'Passwords' },
  { id: 'url', name: 'URL' },
  { id: 'urls', name: 'URLs' },
  { id: 'hashtag', name: 'Hashtag' },
  { id: 'hashtags', name: 'Hashtags' },
  { id: 'comment', name: 'Comment' },
  { id: 'comments', name: 'Comments' },
  { id: 'product_description', name: 'Product Description' },
  { id: 'product_descriptions', name: 'Product Descriptions' },
  { id: 'review', name: 'Review' },
  { id: 'reviews', name: 'Reviews' },
  { id: 'blog_content', name: 'Blog Content' },
];

function TextGenerator({ onGenerate }) {
  const [selectedType, setSelectedType] = useState('random_words');
  const [count, setCount] = useState(10);
  const [passwordLength, setPasswordLength] = useState(12);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          type: selectedType, 
          count,
          passwordLength
        }),
      });
      const data = await response.json();
      if (data.success) {
        setResult(data.data);
        onGenerate({ title: `Text: ${selectedType}`, content: data.data });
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

  const downloadText = () => {
    const blob = new Blob([result], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `text_${selectedType}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const needsCount = ['words', 'sentences', 'paragraphs', 'usernames', 'display_names', 'company_names', 'emails', 'passwords', 'urls', 'hashtags', 'comments', 'product_descriptions', 'reviews', 'blog_content'].some(t => selectedType.includes(t));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Text Data Generator</h2>
        <p className="text-gray-500">Generate lorem ipsum, random words, sentences, emails, passwords, and more</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700"
            >
              {textTypes.map((type) => (
                <option key={type.id} value={type.id}>{type.name}</option>
              ))}
            </select>
          </div>

          {needsCount && (
            <div>
              <label className="block text-sm font-medium mb-2">Count</label>
              <input
                type="number"
                min="1"
                max="1000"
                value={count}
                onChange={(e) => setCount(parseInt(e.target.value) || 10)}
                className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700"
              />
            </div>
          )}

          {selectedType === 'password' || selectedType === 'passwords' ? (
            <div>
              <label className="block text-sm font-medium mb-2">Password Length</label>
              <input
                type="number"
                min="6"
                max="128"
                value={passwordLength}
                onChange={(e) => setPasswordLength(parseInt(e.target.value) || 12)}
                className="w-full p-3 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700"
              />
            </div>
          ) : null}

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
              <button
                onClick={copyToClipboard}
                disabled={!result}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"
              >
                <Copy className="w-4 h-4" />
              </button>
              <button
                onClick={downloadText}
                disabled={!result}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
          <textarea
            value={result}
            readOnly
            placeholder="Generated text will appear here..."
            className="w-full h-80 p-4 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700 font-mono text-sm resize-none"
          />
        </div>
      </div>

      {copied && (
        <div className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
          Copied to clipboard!
        </div>
      )}
    </div>
  );
}

export default TextGenerator;
