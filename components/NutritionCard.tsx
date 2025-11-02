import React from 'react';
import { FoodItem } from '../types';

interface NutritionCardProps {
  item: FoodItem;
  onChange: (updatedItem: FoodItem) => void;
}

const NutritionCard: React.FC<NutritionCardProps> = ({ item, onChange }) => {
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange({ ...item, name: e.target.value });
  };
  
  const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newWeight = parseFloat(e.target.value) || 0;
      // Note: A real app would recalculate macros based on the new weight.
      // For this example, we'll just update the weight.
      onChange({ ...item, weightGrams: newWeight });
  };

  return (
    <div className="bg-white p-4 rounded-lg border border-slate-200 hover:border-purple-500/50 hover:shadow-lg transition-all duration-300">
      <div className="flex justify-between items-start mb-3">
        <input 
            type="text" 
            value={item.name} 
            onChange={handleNameChange}
            className="text-lg font-bold bg-transparent focus:outline-none focus:bg-slate-100 rounded-md p-1 -m-1 w-2/3"
        />
        <div className="flex items-baseline">
            <input 
                type="number"
                value={item.weightGrams} 
                onChange={handleWeightChange}
                className="w-20 text-right bg-transparent focus:outline-none focus:bg-slate-100 rounded-md p-1 -m-1"
            />
            <span className="text-slate-500 ml-1">g</span>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
        <div className="bg-slate-50 p-2 rounded-md text-center">
            <p className="text-slate-500">Calories</p>
            <p className="font-semibold text-purple-600">{item.macros.calories.toFixed(0)}</p>
        </div>
        <div className="bg-slate-50 p-2 rounded-md text-center">
            <p className="text-slate-500">Protein</p>
            <p className="font-semibold text-green-500">{item.macros.protein.toFixed(1)}g</p>
        </div>
        <div className="bg-slate-50 p-2 rounded-md text-center">
            <p className="text-slate-500">Carbs</p>
            <p className="font-semibold text-orange-500">{item.macros.carbs.toFixed(1)}g</p>
        </div>
        <div className="bg-slate-50 p-2 rounded-md text-center">
            <p className="text-slate-500">Fat</p>
            <p className="font-semibold text-pink-600">{item.macros.fat.toFixed(1)}g</p>
        </div>
      </div>
    </div>
  );
};

export default NutritionCard;