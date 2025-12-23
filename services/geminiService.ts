import { GoogleGenAI } from "@google/genai";
import { ElementData } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getElementInsight = async (element: ElementData): Promise<string> => {
  if (!ai) return "Gemini API Key not found. Please check configuration.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Provide a fascinating, obscure 2-sentence fact about the chemical element ${element.name} (${element.symbol}) specifically focusing on its usage in future technology or history. Keep it under 40 words.`,
    });
    return response.text || "No insights available.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Could not fetch AI insights at this moment.";
  }
};
