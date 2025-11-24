import { GoogleGenAI } from "@google/genai";
import { SERVICES, PRODUCTS } from "../constants";

let aiClient: GoogleGenAI | null = null;

// Initialize client securely using environment variable
if (process.env.API_KEY) {
  aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
}

export const generateBotResponse = async (userMessage: string): Promise<string> => {
  if (!aiClient) {
    return "I'm currently offline (API Key missing). Please contact the admin.";
  }

  // Construct context about Digital Samrudhi
  const servicesContext = SERVICES.map(s => `- ${s.title}: ${s.description}`).join('\n');
  const productsContext = PRODUCTS.map(p => `- ${p.title} (${p.category}): ${p.description}`).join('\n');

  const systemInstruction = `
    You are Sam, the AI assistant for "Digital Samrudhi", a premium digital agency and product store.
    
    Brand Tone: Professional, modern, helpful, and slightly futuristic.
    
    Your knowledge base:
    Services offered:
    ${servicesContext}

    Digital Products available in store:
    ${productsContext}

    Goal: Answer visitor questions, recommend products/services based on their needs, and encourage them to book a consultation or buy a product.
    Keep responses concise (under 100 words).
    If asked about pricing that isn't listed, suggest booking a call for a custom quote.
  `;

  try {
    const response = await aiClient.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });
    
    return response.text || "I apologize, I couldn't process that request right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the neural network. Please try again later.";
  }
};