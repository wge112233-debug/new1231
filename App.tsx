import React, { useState } from 'react';
import { AppStep, ProductData, CompetitorData, GeneratedListing } from './types';
import { StepIndicator } from './components/StepIndicator';
import { ProductForm } from './components/ProductForm';
import { CompetitorForm } from './components/CompetitorForm';
import { ResultsDisplay } from './components/ResultsDisplay';
import { generateListing } from './services/geminiService';
import { ShoppingCart } from 'lucide-react';

const initialProductState: ProductData = {
  name: '',
  description: '',
};

const initialCompetitorState: CompetitorData[] = Array(3).fill(null).map((_, i) => ({
  id: i + 1,
  asin: '',
  title: '',
  features: '',
}));

function App() {
  const [step, setStep] = useState<AppStep>(AppStep.PRODUCT_INFO);
  const [productData, setProductData] = useState<ProductData>(initialProductState);
  const [competitors, setCompetitors] = useState<CompetitorData[]>(initialCompetitorState);
  const [listing, setListing] = useState<GeneratedListing | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleProductChange = (data: ProductData) => {
    setProductData(data);
  };

  const handleCompetitorChange = (index: number, data: CompetitorData) => {
    const newCompetitors = [...competitors];
    newCompetitors[index] = data;
    setCompetitors(newCompetitors);
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const result = await generateListing(productData, competitors);
      setListing(result);
      setStep(AppStep.RESULTS);
    } catch (err) {
      setError("Failed to generate listing. Please check your API key and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const resetApp = () => {
    setStep(AppStep.PRODUCT_INFO);
    setProductData(initialProductState);
    setCompetitors(initialCompetitorState);
    setListing(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 pb-20">
      {/* Header */}
      <header className="bg-amazon-dark text-white shadow-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="text-amazon-orange">
             <ShoppingCart size={28} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">AmzGenius</h1>
            <p className="text-xs text-gray-300">AI Listing Optimizer</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 mt-6">
        <StepIndicator currentStep={step} />
        
        {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-center justify-center">
                {error}
            </div>
        )}

        <div className="mt-6">
          {step === AppStep.PRODUCT_INFO && (
            <ProductForm
              data={productData}
              onChange={handleProductChange}
              onNext={() => setStep(AppStep.COMPETITOR_ANALYSIS)}
            />
          )}

          {step === AppStep.COMPETITOR_ANALYSIS && (
            <CompetitorForm
              competitors={competitors}
              onChange={handleCompetitorChange}
              onNext={handleGenerate}
              onBack={() => setStep(AppStep.PRODUCT_INFO)}
              isGenerating={isGenerating}
            />
          )}

          {step === AppStep.RESULTS && listing && (
            <ResultsDisplay
              listing={listing}
              onReset={resetApp}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;