
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDescription = async (keywords: string, marketValue: string, surveyNumber: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "AI service is unavailable. Please set the API_KEY environment variable.";
  }

  const prompt = `
    You are a government land registry official.
    Write a formal, factual, and concise property description for a digital land record.
    The property is designated by Survey Number: ${surveyNumber}.
    It has a market value of ₹${marketValue}.
    Incorporate the following highlights or features: ${keywords}.
    The description should be purely objective and suitable for a legal document.
    Do not use marketing language. Keep it under 100 words. Do not use markdown.
    `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            temperature: 0.3, // Lower temperature for more factual output
            topP: 1,
            topK: 1,
        }
    });
    return response.text;
  } catch (error) {
    console.error("Error generating description with Gemini:", error);
    return "Failed to generate description due to an API error. Please try again later.";
  }
};