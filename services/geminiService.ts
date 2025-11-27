import { GoogleGenAI, Type } from "@google/genai";
import { EventDetails } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const extractEventDetails = async (conversationDump: string): Promise<EventDetails> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Analyze the following messaging conversation dump (likely from WhatsApp) about planning a group meal in Hong Kong.
      Extract the following:
      1. A catchy Event Name.
      2. A list of proposed dates or times mentioned (normalize them to readable strings like "Friday Night" or "Sat 7pm").
      3. Any context about cuisine preferences, location, or vibe (e.g., "spicy", "quiet", "mk style").

      Conversation:
      ${conversationDump}
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            eventName: { type: Type.STRING },
            proposedDates: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            context: { type: Type.STRING },
          },
          required: ["eventName", "proposedDates", "context"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as EventDetails;
  } catch (error) {
    console.error("Error extracting details:", error);
    // Fallback data in case of error (or empty API key in dev)
    return {
      eventName: "Dinner Gathering (Manual)",
      proposedDates: ["Tonight", "Tomorrow Lunch"],
      context: "General Dining"
    };
  }
};