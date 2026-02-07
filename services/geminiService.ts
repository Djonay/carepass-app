
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getGroomingAdvice = async (userDescription: string) => {
  if (!API_KEY) return "AI services are currently unavailable. Please check your API key.";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are StyleHub AI, a grooming consultant. A user is asking for advice: "${userDescription}". 
      Based on trends and professional standards, provide a short, encouraging 2-sentence recommendation 
      for their next haircut or salon service. Mention if it suits a corporate environment.`,
    });

    return response.text || "I recommend consulting with one of our top stylists for a personalized look!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Something went wrong while getting your style advice. Try again later!";
  }
};
