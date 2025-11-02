
import React, { useState, useCallback } from 'react';
import { generateMealIdea } from '../services/geminiService';
import Spinner from './Spinner';

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const aspectRatios = ["1:1", "16:9", "9:16", "4:3", "3:4"];

  const handleGenerateClick = useCallback(async () => {
    if (!prompt) {
      setError('Please enter a prompt to generate an image.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    
    try {
      const imageB64 = await generateMealIdea(prompt, aspectRatio);
      setGeneratedImage(`data:image/jpeg;base64,${imageB64}`);
    } catch (err) {
      setError('Failed to generate image. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, aspectRatio]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gray-800 p-6 md:p-8 rounded-2xl shadow-2xl shadow-cyan-500/10 border border-gray-700">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Meal Idea Generator</h2>
        <p className="text-gray-400 mb-6">Describe a dish you'd like to see, and let AI bring it to life.</p>
        
        <div className="space-y-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A futuristic cyberpunk ramen bowl with neon noodles"
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all"
            rows={3}
          />
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Aspect Ratio</label>
            <div className="flex flex-wrap gap-2">
              {aspectRatios.map(ar => (
                <button
                  key={ar}
                  onClick={() => setAspectRatio(ar)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    aspectRatio === ar ? 'bg-cyan-500 text-white shadow-md' : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                >
                  {ar}
                </button>
              ))}
            </div>
          </div>
          
          {error && <p className="text-red-400">{error}</p>}

          <button
            onClick={handleGenerateClick}
            disabled={isLoading}
            className="w-full bg-cyan-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-cyan-600 disabled:bg-gray-600 transition-all flex justify-center items-center shadow-lg hover:shadow-cyan-500/50"
          >
            {isLoading ? <><Spinner /> Generating...</> : 'Generate Image'}
          </button>
        </div>
      </div>
      
      {isLoading && (
        <div className="mt-8 text-center">
            <div className="flex justify-center items-center bg-gray-800 p-8 rounded-2xl border border-gray-700">
                <Spinner />
                <p className="ml-4 text-lg">Generating your masterpiece...</p>
            </div>
        </div>
      )}

      {generatedImage && (
        <div className="mt-8 bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700">
          <h3 className="text-xl font-bold mb-4">Result</h3>
          <img src={generatedImage} alt="Generated meal idea" className="w-full rounded-lg shadow-md" />
        </div>
      )}
    </div>
  );
};

export default ImageGenerator;
