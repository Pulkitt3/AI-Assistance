/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";
import { Message, Role } from "../types";

// The API key is injected via environment variables
const apiKey = process.env.GEMINI_API_KEY;

let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const AIService = {
  async generateResponse(history: Message[]): Promise<string> {
    if (!ai) {
      throw new Error("Gemini API key is missing. Please configure it in the AI Studio secrets panel.");
    }

    try {
      const contents = history.map((msg) => ({
        role: msg.role === Role.USER ? "user" : "model",
        parts: [{ text: msg.content }],
      }));

      // Remove the last message from contents as it will be passed as the prompt logic if needed,
      // but generateContent takes the full history in contents.
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents,
        config: {
          systemInstruction: "You are a helpful and concise AI Assistant. Use markdown for formatting when appropriate. Be polite and professional.",
        }
      });

      return response.text || "I'm sorry, I couldn't generate a response.";
    } catch (error) {
      console.error("AI Generation Error:", error);
      throw error;
    }
  }
};
