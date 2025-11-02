import { GoogleGenAI, Type, Modality } from "@google/genai";
import { AnalysisResultData } from "../types";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}
const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    totalMacros: {
      type: Type.OBJECT,
      properties: {
        calories: { type: Type.NUMBER },
        protein: { type: Type.NUMBER },
        carbs: { type: Type.NUMBER },
        fat: { type: Type.NUMBER },
      },
      required: ["calories", "protein", "carbs", "fat"],
    },
    foodItems: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          weightGrams: { type: Type.NUMBER },
          macros: {
            type: Type.OBJECT,
            properties: {
              calories: { type: Type.NUMBER },
              protein: { type: Type.NUMBER },
              carbs: { type: Type.NUMBER },
              fat: { type: Type.NUMBER },
            },
            required: ["calories", "protein", "carbs", "fat"],
          },
        },
        required: ["name", "weightGrams", "macros"],
      },
    },
  },
  required: ["totalMacros", "foodItems"],
};


export async function analyzeImage(base64Image: string): Promise<AnalysisResultData> {
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: base64Image,
    },
  };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-pro',
    contents: { parts: [imagePart] },
    config: {
      systemInstruction: "You are MacroSight, an expert AI nutritionist. Analyze the food items in this image. For each distinct food item, provide its name, estimated weight in grams, and a breakdown of its nutritional content (calories, protein, carbohydrates, and fat). Calculate the total macros for all items combined. Return the response as a JSON object that adheres to the provided schema. If you cannot identify an item, omit it from the list. If no food is detected, return an empty list of food items.",
      responseMimeType: "application/json",
      responseSchema: analysisSchema,
    }
  });

  const jsonString = response.text.trim();
  const result = JSON.parse(jsonString);

  // Fallback for empty results
  if (!result.foodItems || result.foodItems.length === 0) {
      return {
          totalMacros: { calories: 0, protein: 0, carbs: 0, fat: 0 },
          foodItems: []
      };
  }
  
  return result;
}

// FIX: Implement and export `generateMealIdea` to be used by ImageGenerator.tsx.
export async function generateMealIdea(prompt: string, aspectRatio: string): Promise<string> {
  const response = await ai.models.generateImages({
    model: 'imagen-4.0-generate-001',
    prompt: prompt,
    config: {
      numberOfImages: 1,
      outputMimeType: 'image/jpeg',
      aspectRatio: aspectRatio,
    },
  });

  const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
  return base64ImageBytes;
}

// FIX: Implement and export `editImage` to be used by ImageEditor.tsx.
export async function editImage(base64Image: string, prompt: string): Promise<string> {
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: base64Image,
    },
  };

  const textPart = {
    text: prompt,
  };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [imagePart, textPart],
    },
    config: {
      responseModalities: [Modality.IMAGE],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return part.inlineData.data;
    }
  }

  throw new Error("Could not edit image. No image data in response.");
}
