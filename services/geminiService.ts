
import { GoogleGenAI, Type } from "@google/genai";
import type { ProductIdea } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const productIdeaSchema = {
  type: Type.OBJECT,
  properties: {
    productName: {
      type: Type.STRING,
      description: "A creative and catchy name for the digital product.",
    },
    tagline: {
      type: Type.STRING,
      description: "A short, memorable slogan for the product.",
    },
    description: {
      type: Type.STRING,
      description: "A brief, one-paragraph description of what the product does."
    },
    coreFeatures: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
        description: "A key feature of the product.",
      },
      description: "A list of 3 to 5 core features.",
    },
    targetAudience: {
      type: Type.STRING,
      description: "A description of the ideal user for this product.",
    },
    monetizationStrategy: {
      type: Type.STRING,
      description: "A potential strategy for generating revenue (e.g., Subscription, Freemium, One-time purchase).",
    },
    uniqueSellingProposition: {
        type: Type.STRING,
        description: "What makes this product stand out from potential competitors."
    }
  },
  required: [
    "productName",
    "tagline",
    "description",
    "coreFeatures",
    "targetAudience",
    "monetizationStrategy",
    "uniqueSellingProposition"
  ],
};

export const generateProductIdea = async (userInput: string): Promise<ProductIdea> => {
  const prompt = `You are an expert digital product strategist and startup founder. Based on the following user input, generate a comprehensive and creative digital product idea.
  
  User Input: "${userInput}"
  
  Flesh out the concept into a full product idea. Return the idea as a JSON object that adheres to the provided schema. Be creative, practical, and inspiring.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: productIdeaSchema,
        temperature: 0.8,
      },
    });

    const jsonText = response.text.trim();
    const parsedResponse = JSON.parse(jsonText);
    
    return parsedResponse as ProductIdea;

  } catch (error) {
    console.error("Error generating product idea:", error);
    throw new Error("Failed to generate idea from AI. The model may be overloaded or the input could not be processed.");
  }
};
