

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function translateText(text: string, targetLanguage: string) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured. Please add it in project secrets.");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Translate the following text to ${targetLanguage}. Return ONLY the translated text. Do not include any introductory sentences, quotes, or explanations. If the text is empty, return an empty string. \n\nText: ${text}`,
    });
    
    const translatedText = response.text;
    
    if (!translatedText) {
      throw new Error("The translation module returned an empty result.");
    }
    
    return translatedText.trim();
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}

export async function detectLanguage(text: string) {
  if (!process.env.GEMINI_API_KEY) {
    return "Unknown";
  }

  const cleanedText = text.trim();
  if (cleanedText.length < 2) return "Unknown";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Task: Detect the natural language of the text provided.
    Rules:
    1. Return ONLY the name of the language (e.g., 'English', 'French', 'Kannada', 'Hindi').
    2. Zero conversational filler.
    3. If unsure, return 'Unknown'.
    4. Text to analyze: "${cleanedText}"`
    });

    const lang = response.text?.trim().replace(/[.]/g, '') || "Unknown";

    // Return "Unknown" if the model gives a long winded answer or clearly fails
    if (lang.split(' ').length > 2) return "Unknown";
    
    return lang || "Unknown";
  } catch (error) {
    console.error("Language detection failed:", error);
    return "Unknown";
  }
}
