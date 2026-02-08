
import { GoogleGenAI } from "@google/genai";

export const getPrintConsultation = async (query: string) => {
  try {
    // Correct initialization with named parameter and direct process.env.API_KEY usage
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a professional print consultant for "Digital Globe". 
          Help the customer with their question about printing (DTF, Sublimation, Laser, Digital etc.). 
          Keep it professional, encouraging, and informative. 
          Customer Question: ${query}`,
      config: {
        systemInstruction: "You are the AI Assistant for Digital Globe, a world-class printing service shop. Be concise and friendly.",
        temperature: 0.7,
      }
    });
    // response.text is a getter property, not a method
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my creative database. Please reach out to our human staff for immediate help!";
  }
};