import React, { useState, useEffect } from 'react';
import { 
  FileText, User, Phone, MapPin, CreditCard, Building2, 
  FileJson, Image, Music, Video, Database, Bug, Zap,
  Sun, Moon, Search, Copy, Download, Trash2, Plus, Check
} from 'lucide-react';
import GeneratorCard from './components/GeneratorCard';
import TextGenerator from './pages/TextGenerator';
import PersonalGenerator from './pages/PersonalGenerator';
import ContactGenerator from './pages/ContactGenerator';
import AddressGenerator from './pages/AddressGenerator';
import FinancialGenerator from './pages/FinancialGenerator';
import GovernmentGenerator from './pages/GovernmentGenerator';
import CompanyGenerator from './pages/CompanyGenerator';
import FileGenerator from './pages/FileGenerator';
import ImageGenerator from './pages/ImageGenerator';
import AudioGenerator from './pages/AudioGenerator';
import VideoGenerator from './pages/VideoGenerator';
import ApiPayloadGenerator from './pages/ApiPayloadGenerator';
import DatabaseGenerator from './pages/DatabaseGenerator';
import EdgeCaseGenerator from './pages/EdgeCaseGenerator';
import PerformanceGenerator from './pages/PerformanceGenerator';

const categories = [
  { id: 'text', name: 'Text Data', icon: FileText, description: 'Lorem ipsum, sentences, paragraphs, etc.' },
  { id: 'personal', name: 'Personal Info', icon: User, description: 'Names, DOB, gender, nationality' },
  { id: 'contact', name: 'Contact Info', icon: Phone, description: 'Phone numbers, emails, social handles' },
  { id: 'address', name: 'Address', icon: MapPin, description: 'Multi-country address generation' },
  { id: 'financial', name: 'Financial', icon: CreditCard, description: 'Cards, bank accounts, UPI IDs' },
  { id: 'government', name: 'Government IDs', icon: Building2, description: 'PAN, Aadhaar, Passport, etc.' },
  { id: 'company', name: 'Company Data', icon: Building2, description: 'Employees, departments, designations' },
  { id: 'files', name: 'File Generator', icon: FileJson, description: 'TXT, CSV, JSON, XML, PDF, DOCX, XLSX' },
  { id: 'images', name: 'Image Generator', icon: Image, description: 'QR codes, barcodes, placeholders' },
  { id: 'audio', name: 'Audio Files', icon: Music, description: 'MP3, WAV, test tones' },
  { id: 'video', name: 'Video Files', icon: Video, description: 'MP4, AVI, sample videos' },
  { id: 'api', name: 'API Payloads', icon: Database, description: 'JSON, XML, GraphQL, SOAP' },
  { id: 'database', name: 'Database Data', icon: Database, description: 'SQL scripts for MySQL, PostgreSQL' },
  { id: 'edge', name: 'Edge Cases', icon: Bug, description: 'SQL injection, XSS, boundary values' },
  { id: 'performance', name: 'Performance Data', icon: Zap, description: 'JMeter, Locust, Gatling data' },
];

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [generatedData, setGeneratedData] = useState([]);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCopy = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDownload = (content, filename) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const addToHistory = (data) => {
    setGeneratedData(prev => [{
      id: Date.now(),
      timestamp: new Date().toISOString(),
      ...data
    }, ...prev.slice(0, 49)]);
  };

  const renderGenerator = () => {
    switch (activeCategory) {
      case 'text': return <TextGenerator onGenerate={addToHistory} />;
      case 'personal': return <PersonalGenerator onGenerate={addToHistory} />;
      case 'contact': return <ContactGenerator onGenerate={addToHistory} />;
      case 'address': return <AddressGenerator onGenerate={addToHistory} />;
      case 'financial': return <FinancialGenerator onGenerate={addToHistory} />;
      case 'government': return <GovernmentGenerator onGenerate={addToHistory} />;
      case 'company': return <CompanyGenerator onGenerate={addToHistory} />;
      case 'files': return <FileGenerator onGenerate={addToHistory} onCopy={handleCopy} onDownload={handleDownload} />;
      case 'images': return <ImageGenerator onGenerate={addToHistory} />;
      case 'audio': return <AudioGenerator onGenerate={addToHistory} />;
      case 'video': return <VideoGenerator onGenerate={addToHistory} />;
      case 'api': return <ApiPayloadGenerator onGenerate={addToHistory} />;
      case 'database': return <DatabaseGenerator onGenerate={addToHistory} />;
      case 'edge': return <EdgeCaseGenerator onGenerate={addToHistory} />;
      case 'performance': return <PerformanceGenerator onGenerate={addToHistory} />;
      default: return null;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b shadow-sm`}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {activeCategory && (
                <button
                  onClick={() => setActiveCategory(null)}
                  className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                >
                  ← Back
                </button>
              )}
              <div className={`p-2 rounded-lg ${darkMode ? 'bg-blue-600' : 'bg-blue-500'}`}>
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">QA Test Data Generator</h1>
                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Free • No Login • No Database
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                <input
                  type="text"
                  placeholder="Search generators..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`pl-10 pr-4 py-2 rounded-lg w-64 text-sm border ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg ${darkMode ? 'bg-gray-700 text-yellow-400' : 'bg-gray-100 text-gray-600'} hover:opacity-80 transition-opacity`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Ad Banner Placeholder */}
      <div className={`${darkMode ? 'bg-gray-800/50' : 'bg-blue-50'} border-b ${darkMode ? 'border-gray-700' : 'border-blue-100'}`}>
        <div className="max-w-7xl mx-auto px-4 py-3 text-center">
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-blue-600'}`}>
            🎯 Your Ad Here — Support Free QA Tools
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeCategory ? (
          renderGenerator()
        ) : (
          <>
            {/* Hero Section */}
            <div className={`text-center py-8 ${darkMode ? 'text-gray-100' : 'text-gray-900'}`}>
              <h2 className="text-3xl font-bold mb-2">
                Generate Test Data for QA & Development
              </h2>
              <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                15+ generators • Multi-country support • Completely free
              </p>
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredCategories.map((category) => (
                <GeneratorCard
                  key={category.id}
                  category={category}
                  onClick={() => setActiveCategory(category.id)}
                  darkMode={darkMode}
                />
              ))}
            </div>

            {/* History Section */}
            {generatedData.length > 0 && (
              <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Recent Generations</h3>
                  <button
                    onClick={() => setGeneratedData([])}
                    className={`text-sm flex items-center gap-1 ${darkMode ? 'text-gray-400 hover:text-red-400' : 'text-gray-500 hover:text-red-600'}`}
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear All
                  </button>
                </div>
                <div className="space-y-2">
                  {generatedData.slice(0, 10).map((item) => (
                    <div
                      key={item.id}
                      className={`p-3 rounded-lg flex items-center justify-between ${
                        darkMode ? 'bg-gray-800' : 'bg-white border border-gray-200'
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{item.title || item.type || 'Generated Data'}</p>
                        <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {new Date(item.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {item.content && (
                          <button
                            onClick={() => handleCopy(item.content, item.id)}
                            className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                          >
                            {copiedId === item.id ? (
                              <Check className="w-4 h-4 text-green-500" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer Ad */}
      <footer className={`mt-12 border-t ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 py-6 text-center">
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            🎯 Your Ad Here — Support Free QA Tools
          </p>
          <p className={`text-xs mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            © 2024 QA Test Data Generator • All data is for testing purposes only
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
