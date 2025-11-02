import React, { useState, useCallback } from 'react';
import { analyzeImage } from '../services/geminiService';
import { AnalysisResultData } from '../types';
import { CameraIcon } from '../constants';
import Spinner from './Spinner';

interface ImageUploaderProps {
  onAnalysisComplete: (result: AnalysisResultData, image: string) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onAnalysisComplete }) => {
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyzeClick = useCallback(async () => {
    if (!image) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const base64Image = image.split(',')[1];
      const result = await analyzeImage(base64Image);
      onAnalysisComplete(result, image);
    } catch (err) {
      setError('Failed to analyze the image. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [image, onAnalysisComplete]);

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border-slate-200/50 max-w-2xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Upload Your Meal</h2>
      <p className="text-slate-500 mb-6">Let's see what you're eating. Get an instant macro breakdown from a photo.</p>
      
      <div className="mb-6">
        <label htmlFor="image-upload" className="cursor-pointer group">
          <div className="w-full h-64 border-2 border-dashed border-slate-300 rounded-lg flex flex-col justify-center items-center group-hover:border-purple-500 transition-colors duration-300 bg-slate-50/50">
            {image ? (
              <img src={image} alt="Preview" className="w-full h-full object-contain rounded-lg p-2" />
            ) : (
              <>
                <CameraIcon className="w-16 h-16 text-slate-400 group-hover:text-purple-500 transition-colors duration-300" />
                <p className="mt-2 text-slate-500">Click to upload an image</p>
              </>
            )}
          </div>
        </label>
        <input id="image-upload" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <button
        onClick={handleAnalyzeClick}
        disabled={!image || isLoading}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/40 disabled:from-slate-400 disabled:to-slate-500 disabled:shadow-none disabled:scale-100 disabled:cursor-not-allowed flex justify-center items-center"
      >
        {isLoading ? (
          <>
            <Spinner />
            Analyzing...
          </>
        ) : (
          'Analyze Meal'
        )}
      </button>
    </div>
  );
};

export default ImageUploader;
