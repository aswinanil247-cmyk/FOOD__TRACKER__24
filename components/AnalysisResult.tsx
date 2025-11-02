import React, { useState } from 'react';
import { AnalysisResultData, FoodItem } from '../types';
import NutritionCard from './NutritionCard';

interface AnalysisResultProps {
  result: AnalysisResultData;
  image: string;
  onReset: () => void;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ result: initialResult, image, onReset }) => {
  const [result, setResult] = useState<AnalysisResultData>(initialResult);
  
  const handleItemChange = (index: number, updatedItem: FoodItem) => {
    const newFoodItems = [...result.foodItems];
    newFoodItems[index] = updatedItem;

    const newTotalMacros = newFoodItems.reduce((acc, item) => ({
        calories: acc.calories + item.macros.calories,
        protein: acc.protein + item.macros.protein,
        carbs: acc.carbs + item.macros.carbs,
        fat: acc.fat + item.macros.fat,
    }), {calories: 0, protein: 0, carbs: 0, fat: 0});
    
    setResult({ foodItems: newFoodItems, totalMacros: newTotalMacros });
  };
  
  return (
    <div className="max-w-6xl mx-auto animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-4 md:p-6 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold mb-4 text-slate-900">Your Plate, Decoded.</h2>
          <img src={image} alt="Analyzed meal" className="w-full rounded-lg mb-6 shadow-md" />
           <div className="grid grid-cols-2 gap-4">
               <button onClick={onReset} className="w-full bg-slate-200 text-slate-800 font-bold py-3 px-4 rounded-lg hover:bg-slate-300 transition-colors">
                  Analyze Another
                </button>
                <button 
                  onClick={() => alert('Meal saved to your diary!')} 
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/40"
                >
                  Save to Diary
                </button>
            </div>
        </div>
        
        <div>
          <div className="bg-white p-6 rounded-2xl shadow-xl mb-6">
            <h3 className="text-xl font-bold mb-4 text-slate-900">Total Macros</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="bg-slate-100 p-3 rounded-lg">
                    <p className="text-sm text-slate-500">Calories</p>
                    <p className="text-2xl font-bold text-purple-600">{result.totalMacros.calories.toFixed(0)}</p>
                </div>
                <div className="bg-slate-100 p-3 rounded-lg">
                    <p className="text-sm text-slate-500">Protein</p>
                    <p className="text-2xl font-bold text-green-500">{result.totalMacros.protein.toFixed(1)}g</p>
                </div>
                <div className="bg-slate-100 p-3 rounded-lg">
                    <p className="text-sm text-slate-500">Carbs</p>
                    <p className="text-2xl font-bold text-orange-500">{result.totalMacros.carbs.toFixed(1)}g</p>
                </div>
                <div className="bg-slate-100 p-3 rounded-lg">
                    <p className="text-sm text-slate-500">Fat</p>
                    <p className="text-2xl font-bold text-pink-600">{result.totalMacros.fat.toFixed(1)}g</p>
                </div>
            </div>
          </div>
          
          <h3 className="text-xl font-bold mb-4 text-slate-900">Detected Items</h3>
          <div className="space-y-4">
            {result.foodItems.map((item, index) => (
              <NutritionCard key={index} item={item} onChange={(updatedItem) => handleItemChange(index, updatedItem)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;