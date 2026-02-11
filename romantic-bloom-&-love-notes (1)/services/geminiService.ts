
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateLoveNote = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Write a short, incredibly sweet, and poetic one-sentence love note for Mandy. Call her 'Princess' or 'Mandy'. Mention her beauty, her radiant smile, or how she makes every day better. The note should be heartfelt, sincere, and under 20 words. Make it feel like a royal declaration of love for the prettiest girl ever.",
      config: {
        temperature: 1.0,
        topK: 64,
        topP: 0.95,
      },
    });
    return response.text?.trim() || "Princess Mandy, your smile is the most beautiful light in my world.";
  } catch (error) {
    console.error("Error generating love note:", error);
    return "Mandy, you are the most beautiful Princess I could ever dream of.";
  }
};
