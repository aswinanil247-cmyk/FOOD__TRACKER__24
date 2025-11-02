export interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface FoodItem {
  name: string;
  weightGrams: number;
  macros: Nutrition;
}

export interface AnalysisResultData {
  totalMacros: Nutrition;
  foodItems: FoodItem[];
}
