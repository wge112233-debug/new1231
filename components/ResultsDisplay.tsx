import React, { useState } from 'react';
import { GeneratedListing } from '../types';
import { Copy, Check, RotateCcw, Download } from 'lucide-react';

interface ResultsDisplayProps {
  listing: GeneratedListing;
  onReset: () => void;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ listing, onReset }) => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopy = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Reasoning Card */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-6 rounded-xl">
        <h3 className="font-semibold text-amazon-blue mb-2 flex items-center gap-2">
            AI Strategy Insight
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed italic">
            "{listing.reasoning}"
        </p>
      </div>

      {/* Main Listing Content */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">Generated Listing</h3>
            <div className="flex gap-2">
                <button 
                    onClick={onReset}
                    className="flex items-center gap-2 text-sm text-gray-600 hover:text-amazon-blue px-3 py-1.5 rounded-md hover:bg-gray-200 transition-colors"
                >
                    <RotateCcw size={14} />
                    Start Over
                </button>
            </div>
        </div>

        <div className="p-6 space-y-8">
            {/* Title */}
            <div className="group relative">
                <div className="flex justify-between items-baseline mb-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Product Title</label>
                    <button 
                        onClick={() => handleCopy(listing.title, 'title')}
                        className="text-gray-400 hover:text-amazon-orange transition-colors"
                        title="Copy Title"
                    >
                        {copiedSection === 'title' ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                    </button>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-gray-800 leading-snug font-medium">
                    {listing.title}
                </div>
                <p className="text-xs text-right text-gray-400 mt-1">{listing.title.length} characters</p>
            </div>

            {/* Bullets */}
            <div className="group relative">
                <div className="flex justify-between items-baseline mb-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Five Bullet Points</label>
                    <button 
                         onClick={() => handleCopy(listing.bulletPoints.join('\n'), 'bullets')}
                        className="text-gray-400 hover:text-amazon-orange transition-colors"
                        title="Copy All Bullets"
                    >
                        {copiedSection === 'bullets' ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                    </button>
                </div>
                <ul className="space-y-3">
                    {listing.bulletPoints.map((bullet, idx) => (
                        <li key={idx} className="flex gap-3 text-sm text-gray-700">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amazon-orange text-white flex items-center justify-center text-xs font-bold mt-0.5">
                                {idx + 1}
                            </span>
                            <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 flex-grow">
                                {bullet}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Description */}
            <div className="group relative">
                 <div className="flex justify-between items-baseline mb-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Product Description (HTML)</label>
                    <button 
                        onClick={() => handleCopy(listing.description, 'description')}
                        className="text-gray-400 hover:text-amazon-orange transition-colors"
                        title="Copy HTML"
                    >
                        {copiedSection === 'description' ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                    </button>
                </div>
                <div className="p-4 bg-gray-900 text-gray-300 font-mono text-xs rounded-lg border border-gray-700 overflow-x-auto whitespace-pre-wrap">
                    {listing.description}
                </div>
            </div>

             {/* Search Terms */}
             <div className="group relative">
                 <div className="flex justify-between items-baseline mb-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Backend Search Terms</label>
                    <button 
                        onClick={() => handleCopy(listing.searchTerms, 'searchTerms')}
                        className="text-gray-400 hover:text-amazon-orange transition-colors"
                        title="Copy Search Terms"
                    >
                        {copiedSection === 'searchTerms' ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                    </button>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-gray-600 text-sm">
                    {listing.searchTerms}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};