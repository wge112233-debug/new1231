import React, { useState } from 'react';
import { CompetitorData } from '../types';
import { ArrowRight, ArrowLeft, Users, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

interface CompetitorFormProps {
  competitors: CompetitorData[];
  onChange: (index: number, data: CompetitorData) => void;
  onNext: () => void;
  onBack: () => void;
  isGenerating: boolean;
}

export const CompetitorForm: React.FC<CompetitorFormProps> = ({
  competitors,
  onChange,
  onNext,
  onBack,
  isGenerating
}) => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const handleChange = (index: number, field: keyof CompetitorData, value: string) => {
    const updated = { ...competitors[index], [field]: value };
    onChange(index, updated);
  };

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const fillExampleData = () => {
     // Helper for demo purposes
     const examples = [
         { id: 1, asin: 'B08X12345', title: 'Top Brand Quiet Air Purifier for Home', features: 'HEPA Filter removes 99.97% of dust. Ultra quiet sleep mode 24dB. Compact design for travel.' },
         { id: 2, asin: 'B09Y67890', title: 'PureAir Max - HEPA Air Filter Cleaner', features: '3-Stage Filtration system. Removes pet dander and smoke. 3 Fan speeds. Night light function.' },
         { id: 3, asin: 'B07Z54321', title: 'EcoBreeze Personal Air Purifier', features: 'Low energy consumption. USB powered. Portable handle. Aromatherapy sponge included.' }
     ];
     examples.forEach((ex, i) => onChange(i, ex));
  };

  const isValid = competitors.every(c => c.title.trim().length > 0 && c.features.trim().length > 0);

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-50 text-purple-700 rounded-lg">
            <Users size={24} />
            </div>
            <div>
            <h2 className="text-xl font-bold text-gray-900">Analyze Competitors</h2>
            <p className="text-sm text-gray-500">Enter details from 3 similar top-selling products.</p>
            </div>
        </div>
        <button 
            onClick={fillExampleData}
            className="text-xs text-amazon-blue hover:underline font-medium"
        >
            Autofill Examples
        </button>
      </div>

      <div className="space-y-4 mb-8">
        {competitors.map((comp, index) => (
          <div key={comp.id} className="border border-gray-200 rounded-lg overflow-hidden transition-all">
            <button
              onClick={() => toggleAccordion(index)}
              className={`w-full flex items-center justify-between p-4 text-left transition-colors ${
                openIndex === index ? 'bg-gray-50' : 'bg-white hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                    openIndex === index ? 'bg-amazon-orange text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {index + 1}
                </span>
                <span className="font-medium text-gray-700">
                  {comp.title ? comp.title.substring(0, 40) + (comp.title.length > 40 ? '...' : '') : `Competitor ${index + 1}`}
                </span>
              </div>
              {openIndex === index ? <ChevronUp size={18} className="text-gray-400" /> : <ChevronDown size={18} className="text-gray-400" />}
            </button>

            {openIndex === index && (
              <div className="p-4 bg-white border-t border-gray-100 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-1">
                    <label className="block text-xs font-medium text-gray-500 uppercase mb-1">ASIN (Optional)</label>
                    <input
                      type="text"
                      value={comp.asin}
                      onChange={(e) => handleChange(index, 'asin', e.target.value)}
                      placeholder="B0..."
                      className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-amazon-orange outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Product Title</label>
                    <input
                      type="text"
                      value={comp.title}
                      onChange={(e) => handleChange(index, 'title', e.target.value)}
                      placeholder="Copy the full product title..."
                      className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-amazon-orange outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Bullets & Key Features</label>
                  <textarea
                    value={comp.features}
                    onChange={(e) => handleChange(index, 'features', e.target.value)}
                    rows={4}
                    placeholder="Paste the 5 bullet points or key features here..."
                    className="w-full px-3 py-2 text-sm rounded border border-gray-300 focus:ring-1 focus:ring-amazon-orange outline-none resize-y"
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-6 py-3 text-gray-600 font-medium hover:text-amazon-dark transition-colors"
        >
          <ArrowLeft size={18} />
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!isValid || isGenerating}
          className={`flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-white transition-all transform ${
            isValid && !isGenerating
              ? 'bg-amazon-blue hover:bg-slate-700 shadow-md hover:shadow-lg'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          {isGenerating ? (
            <>
              <Sparkles className="animate-spin" size={18} />
              Generating Magic...
            </>
          ) : (
            <>
              Generate Listing
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </div>
    </div>
  );
};