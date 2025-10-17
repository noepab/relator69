import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const TAGLINES_CACHE_KEY = 'sige-taglines-cache';

export const generateTaglines = async (): Promise<string[]> => {
    // Try to retrieve from localStorage first for persistent caching
    try {
        const cachedData = localStorage.getItem(TAGLINES_CACHE_KEY);
        if (cachedData) {
            return JSON.parse(cachedData);
        }
    } catch (e) {
        console.error("Failed to read from localStorage:", e);
    }

    const fallbackTaglines = [
        "Where reality bends.",
        "The frequency of the future.",
        "An echo from another dimension.",
        "Art that watches you back.",
        "69 hours of pure creation."
    ];

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: 'Generate 5 creative and short taglines for an avant-garde arts and music festival called "RELATOR 69". The taglines should be mysterious and intriguing.',
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.STRING
                    }
                }
            }
        });
        const taglines = JSON.parse(response.text);
        
        const result = Array.isArray(taglines) ? taglines.filter(t => typeof t === 'string' && t.length > 0) : [];
        
        if (result.length > 0) {
            localStorage.setItem(TAGLINES_CACHE_KEY, JSON.stringify(result));
            return result;
        }

        throw new Error("Received empty or invalid taglines from API");

    } catch (error: any) {
        const errorMessage = String(error?.message || error);
        if (errorMessage.includes("429") || errorMessage.includes("RESOURCE_EXHAUSTED")) {
            console.warn("Gemini API quota exceeded. Using fallback taglines. This is expected if the free tier limit is reached.");
        } else {
            console.error("Error generating taglines:", error);
        }
        // On any error, cache the fallback taglines to prevent repeated API calls
        localStorage.setItem(TAGLINES_CACHE_KEY, JSON.stringify(fallbackTaglines));
        return fallbackTaglines;
    }
};

export const getAIAssistantResponse = async (userInput: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: userInput,
            config: {
                systemInstruction: "You are an AI assistant for the RELATOR 69 arts and music festival. You are knowledgeable about the festival's events, artists, map, and general information. Keep your responses concise and helpful.",
            }
        });
        return response.text;
    } catch (error: any) {
        const errorMessage = String(error?.message || error);
        const fallbackResponse = "Sorry, I'm having trouble connecting to the network right now. Please try again later.";
        
        if (errorMessage.includes("429") || errorMessage.includes("RESOURCE_EXHAUSTED")) {
            console.warn("Gemini API quota exceeded for AI Assistant.");
            return "My apologies, I've hit my request limit for now. Please try asking me again later.";
        } else {
            console.error("Error getting AI assistant response:", error);
        }

        return fallbackResponse;
    }
};
