import { GoogleGenAI, Type } from "@google/genai";
import { Puzzle } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const puzzleService = {
  async generatePuzzle(grade: '11' | '12', type: 'logic' | 'math' | 'physics'): Promise<Puzzle> {
    const prompt = `Generate a high-level ${type} puzzle for a grade ${grade} student. 
    If math, focus on calculus or probability. 
    If physics, focus on mechanics.
    The puzzle should be challenging and suitable for competitive exam preparation.
    Return the puzzle in the specified JSON format.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Provide exactly 4 options."
            },
            correctAnswer: { type: Type.STRING, description: "The exact string from the options array." },
            explanation: { type: Type.STRING },
            difficulty: { type: Type.STRING, enum: ["easy", "medium", "hard"] },
            points: { type: Type.NUMBER }
          },
          required: ["question", "options", "correctAnswer", "explanation", "difficulty", "points"]
        }
      }
    });

    const puzzleData = JSON.parse(response.text);
    return {
      id: Math.random().toString(36).substring(7),
      type,
      ...puzzleData
    };
  }
};
