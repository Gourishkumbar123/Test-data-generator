import React from 'react';
import { ArrowRight } from 'lucide-react';

function GeneratorCard({ category, onClick, darkMode }) {
  const Icon = category.icon;

  return (
    <button
      onClick={onClick}
      className={`group relative p-5 rounded-xl border text-left transition-all duration-200 hover:scale-[1.02] hover:shadow-lg ${
        darkMode
          ? 'bg-gray-800 border-gray-700 hover:border-blue-500 hover:bg-gray-750'
          : 'bg-white border-gray-200 hover:border-blue-400 hover:bg-blue-50'
      }`}
    >
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-lg ${
          darkMode ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-100 text-blue-600'
        }`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold mb-1">{category.name}</h3>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {category.description}
          </p>
        </div>
        <ArrowRight className={`w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity ${
          darkMode ? 'text-blue-400' : 'text-blue-500'
        }`} />
      </div>
    </button>
  );
}

export default GeneratorCard;
