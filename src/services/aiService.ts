import { GoogleGenAI, Type } from "@google/genai";
import { Property, Booking } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generatePropertyInsights(properties: Property[], bookings: Booking[]) {
  try {
    const prompt = `
      As a property management AI assistant for an Indian real estate company, analyze the following data and provide 3 actionable insights.
      
      Properties: ${JSON.stringify(properties.map(p => ({ name: p.name, location: p.location, price: p.price, occupancy: p.occupancyRate })))}
      Recent Bookings: ${JSON.stringify(bookings.map(b => ({ property: b.propertyName, amount: b.amount, status: b.status })))}
      
      Return the response as a JSON array of objects with these fields:
      - title: A short, catchy title
      - description: A detailed explanation of the insight
      - type: "positive", "negative", or "neutral"
      - action: (optional) A short action label like "Apply Discount" or "Increase Price"
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              type: { type: Type.STRING, enum: ["positive", "negative", "neutral"] },
              action: { type: Type.STRING }
            },
            required: ["title", "description", "type"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("AI Insight Generation Error:", error);
    return null;
  }
}

export async function askAIAboutPortfolio(query: string, properties: Property[]) {
  try {
    const prompt = `
      User Query: ${query}
      
      Portfolio Data: ${JSON.stringify(properties.map(p => ({ name: p.name, location: p.location, price: p.price, occupancy: p.occupancyRate })))}
      
      Provide a professional, helpful response as a property management expert. Keep it concise.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("AI Chat Error:", error);
    return "I'm sorry, I'm having trouble connecting to my AI brain right now.";
  }
}
