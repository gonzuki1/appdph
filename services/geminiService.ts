import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.warn("API_KEY environment variable not set. Chatbot will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });
const model = 'gemini-3-pro-preview';

export const askGemini = async (prompt: string): Promise<string> => {
  if (!apiKey) {
    return "The chatbot is currently disabled because the API key is not configured.";
  }

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    
    if (response.text) {
        return response.text;
    } else {
        return "Sorry, I couldn't generate a response. The result was empty. Please try again.";
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return `An error occurred while communicating with the AI. Please check the console for details. Error: ${error instanceof Error ? error.message : String(error)}`;
  }
};
