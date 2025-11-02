
import React, { useState, useCallback } from 'react';
import { editImage } from '../services/geminiService';
import Spinner from './Spinner';
import { CameraIcon } from '../constants';

const ImageEditor: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImage(reader.result as string);
        setEditedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditClick = useCallback(async () => {
    if (!originalImage) {
      setError('Please upload an image to edit.');
      return;
    }
    if (!prompt) {
      setError('Please enter an editing instruction.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImage(null);

    try {
      const base64Image = originalImage.split(',')[1];
      const resultB64 = await editImage(base64Image, prompt);
      setEditedImage(`data:image/png;base64,${resultB64}`);
    } catch (err) {
      setError('Failed to edit image. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, prompt]);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-gray-800 p-6 md:p-8 rounded-2xl shadow-2xl shadow-cyan-500/10 border border-gray-700">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">AI Image Editor</h2>
        <p className="text-gray-400 mb-6">Upload a photo and tell the AI how to change it.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
                 <label htmlFor="image-editor-upload" className="cursor-pointer group">
                  <div className="w-full h-64 border-2 border-dashed border-gray-600 rounded-lg flex flex-col justify-center items-center group-hover:border-cyan-400 transition-colors duration-300 bg-gray-900/50">
                    {originalImage ? (
                      <img src={originalImage} alt="Original for editing" className="w-full h-full object-contain rounded-lg p-2" />
                    ) : (
                      <>
                        <CameraIcon className="w-16 h-16 text-gray-500 group-hover:text-cyan-400 transition-colors duration-300" />
                        <p className="mt-2 text-gray-400">Upload an image</p>
                      </>
                    )}
                  </div>
                </label>
                <input id="image-editor-upload" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
            </div>
            <div className="space-y-4">
                 <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., Add a retro filter, or remove the person in the background"
                    className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all"
                    rows={4}
                 />
                 {error && <p className="text-red-400">{error}</p>}
                 <button
                    onClick={handleEditClick}
                    disabled={!originalImage || isLoading}
                    className="w-full bg-cyan-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-cyan-600 disabled:bg-gray-600 transition-all flex justify-center items-center shadow-lg hover:shadow-cyan-500/50"
                  >
                    {isLoading ? <><Spinner /> Editing...</> : 'Apply Edit'}
                  </button>
            </div>
        </div>
      </div>
      
      {isLoading && (
        <div className="mt-8 text-center">
            <div className="flex justify-center items-center bg-gray-800 p-8 rounded-2xl border border-gray-700">
                <Spinner />
                <p className="ml-4 text-lg">Applying AI magic...</p>
            </div>
        </div>
      )}

      {editedImage && (
        <div className="mt-8">
            <h3 className="text-xl font-bold mb-4 text-center">Edit Result</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-800 p-4 rounded-2xl border border-gray-700">
                    <h4 className="font-semibold mb-2 text-center text-gray-300">Original</h4>
                    <img src={originalImage!} alt="Original" className="w-full rounded-lg" />
                </div>
                <div className="bg-gray-800 p-4 rounded-2xl border border-cyan-500/50 shadow-lg">
                    <h4 className="font-semibold mb-2 text-center text-cyan-400">Edited</h4>
                    <img src={editedImage} alt="Edited" className="w-full rounded-lg" />
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default ImageEditor;
