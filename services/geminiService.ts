
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function explainBiologicalConcept(questionText: string, concept: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a world-class biology professor. Explain the following concept or question simply and clearly for a student. 
      Question/Concept: ${questionText}
      Relevant Term: ${concept}`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 300,
      },
    });
    return response.text || "I'm sorry, I couldn't generate an explanation right now.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The BioAI tutor is currently unavailable. Please check your internet connection.";
  }
}
