import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize Gemini Client
// NOTE: process.env.API_KEY must be set in the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateTravelItinerary = async (
  preferences: string,
  duration: string,
  language: string
): Promise<string> => {
  try {
    const prompt = `
      You are an expert travel guide for Madagascar. 
      Create a personalized travel itinerary based on the following user preferences:
      - Interests/Style: ${preferences}
      - Duration: ${duration}
      - Language: ${language}

      Format the response as a clean, day-by-day itinerary with markdown. 
      Highlight specific locations (like Nosy Be, Tsingy, etc.) and activities. 
      Be enthusiastic and persuasive.
      Keep it under 500 words.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster response on this simple task
      }
    });

    return response.text || "Sorry, I couldn't generate an itinerary at this moment. Please try again.";
  } catch (error) {
    console.error("Error generating itinerary:", error);
    return "An error occurred while connecting to the AI guide. Please ensure your API key is valid.";
  }
};
