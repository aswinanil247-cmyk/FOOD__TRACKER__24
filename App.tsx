import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import AnalysisResult from './components/AnalysisResult';
import { AnalysisResultData } from './types';

const App: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResultData | null>(null);
  const [imageToAnalyze, setImageToAnalyze] = useState<string | null>(null);

  const handleAnalysisComplete = (result: AnalysisResultData, image: string) => {
    setAnalysisResult(result);
    setImageToAnalyze(image);
  };
  
  const handleReset = () => {
    setAnalysisResult(null);
    setImageToAnalyze(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 font-sans">
      <Header onReset={handleReset} />
      <main className="container mx-auto p-4 md:p-8">
        {analysisResult && imageToAnalyze ? (
          <AnalysisResult result={analysisResult} image={imageToAnalyze} onReset={handleReset} />
        ) : (
          <ImageUploader onAnalysisComplete={handleAnalysisComplete} />
        )}
      </main>
    </div>
  );
};

export default App;