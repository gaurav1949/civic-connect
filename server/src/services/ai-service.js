import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function askGemini(prompt) {
  try {
    const interaction = await ai.interactions.create({
      model: "gemini-3.6-flash",
      input: prompt,
    });
    const text=interaction.output_text.trim();
    return JSON.parse(text);
  } catch (err) {
    console.error("Gemini API Error:", err);
    throw err;
  }
}
