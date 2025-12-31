import React from 'react';
import { ProductData } from '../types';
import { ArrowRight, Package } from 'lucide-react';

interface ProductFormProps {
  data: ProductData;
  onChange: (data: ProductData) => void;
  onNext: () => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({ data, onChange, onNext }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
  };

  const isValid = data.name.trim().length > 0 && data.description.trim().length > 0;

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-50 text-amazon-blue rounded-lg">
          <Package size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">What are you selling?</h2>
          <p className="text-sm text-gray-500">Provide the core details of your product.</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Product Name / Keyword
          </label>
          <input
            type="text"
            name="name"
            value={data.name}
            onChange={handleChange}
            placeholder="e.g. Ultra-Quiet Portable Air Purifier"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amazon-orange focus:border-transparent outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Brief Description & Key Features
          </label>
          <textarea
            name="description"
            value={data.description}
            onChange={handleChange}
            rows={5}
            placeholder="Describe your product's main benefits, materials, size, and what makes it unique..."
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amazon-orange focus:border-transparent outline-none transition-all resize-none"
          />
        </div>

        <div className="pt-4 flex justify-end">
          <button
            onClick={onNext}
            disabled={!isValid}
            className={`flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-white transition-all transform ${
              isValid
                ? 'bg-amazon-blue hover:bg-slate-700 shadow-md hover:shadow-lg hover:-translate-y-0.5'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            Next Step
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};