import { GoogleGenAI, Type } from "@google/genai";
import { ProductData, CompetitorData, GeneratedListing } from "../types";

// Fix: Use process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateListing = async (
  product: ProductData,
  competitors: CompetitorData[]
): Promise<GeneratedListing> => {
  // Fix: Check process.env.API_KEY directly
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please set process.env.API_KEY");
  }

  const competitorContext = competitors
    .map(
      (c, i) => `
      COMPETITOR ${i + 1} (ASIN: ${c.asin || 'N/A'}):
      Title: ${c.title}
      Key Features/Bullets: ${c.features}
      `
    )
    .join("\n---\n");

  const prompt = `
    You are an expert Amazon E-commerce Copywriter and SEO Specialist.
    
    My Product Name: ${product.name}
    My Product Description: ${product.description}

    Here is an analysis of top 3 competitors in this niche:
    ${competitorContext}

    TASK:
    Create a highly optimized Amazon listing for MY PRODUCT.
    1. Analyze the competitors to find high-performing keywords and emotional triggers.
    2. Write a Title that is SEO friendly (approx 150-200 chars), places main keywords early, and is readable.
    3. Write 5 Bullet Points (Features & Benefits). Each bullet should start with a capitalized benefit hook (e.g., "LONG LASTING BATTERY:").
    4. Write a HTML Product Description (plain text with simple <br> and <b> tags allowed) that expands on the features.
    5. Provide a list of backend Search Terms (max 249 bytes, space separated).
    6. Briefly explain your reasoning for the chosen angle.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "The optimized Amazon product title." },
            bulletPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "5 distinct bullet points highlighting features and benefits.",
            },
            description: { type: Type.STRING, description: "HTML formatted product description." },
            searchTerms: { type: Type.STRING, description: "Space-separated backend search terms." },
            reasoning: { type: Type.STRING, description: "Brief explanation of SEO strategy used." },
          },
          required: ["title", "bulletPoints", "description", "searchTerms", "reasoning"],
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response generated from Gemini.");
    }

    return JSON.parse(text) as GeneratedListing;
  } catch (error) {
    console.error("Error generating listing:", error);
    throw error;
  }
};