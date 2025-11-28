import { GoogleGenAI, Type } from "@google/genai";
import { RequestType, UrgencyLevel } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeRequestWithAI = async (description: string) => {
  if (!apiKey) {
    // Fallback if no API key for demo purposes
    return {
      urgency: UrgencyLevel.MEDIUM,
      type: RequestType.OTHER,
      summary: "AI analysis unavailable (No API Key). Manual review required."
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze the following disaster relief request. 
      Determine the urgency (LOW, MEDIUM, HIGH, CRITICAL), the category (MEDICAL, FOOD_WATER, SHELTER, RESCUE, OTHER), and provide a very brief 1-sentence summary of the key need.
      
      Request Description: "${description}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            urgency: { type: Type.STRING, enum: Object.values(UrgencyLevel) },
            type: { type: Type.STRING, enum: Object.values(RequestType) },
            summary: { type: Type.STRING }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return {
      urgency: UrgencyLevel.MEDIUM,
      type: RequestType.OTHER,
      summary: "AI analysis failed. Please review manually."
    };
  }
};

export const generateSituationReport = async (requests: any[], resources: any[]) => {
  if (!apiKey) return "AI Situation Report unavailable (No API Key).";

  try {
    const context = `
    Current Active Requests: ${JSON.stringify(requests.map(r => ({ type: r.type, urgency: r.urgency, desc: r.description })))}
    Available Resources: ${JSON.stringify(resources.map(r => ({ name: r.name, qty: r.quantity, cat: r.category })))}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a disaster response coordinator AI. Based on the provided data, generate a concise, strategic situation report (max 150 words). 
      Highlight critical gaps between needs and resources, and suggest 2 key actions for the team.
      
      Data:
      ${context}`
    });

    return response.text || "Could not generate report.";
  } catch (error) {
    console.error("Report generation failed:", error);
    return "Error generating situation report.";
  }
};

export const chatWithAssistant = async (message: string, history: string[]) => {
    if (!apiKey) return "I'm offline right now (No API Key). Stay safe!";
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `You are a helpful disaster relief assistant. Provide calm, accurate, and safety-focused advice. Keep answers short (under 50 words).
            
            User: ${message}`
        });
        return response.text;
    } catch (e) {
        return "I'm having trouble connecting. Please try again or call emergency services if critical.";
    }
}