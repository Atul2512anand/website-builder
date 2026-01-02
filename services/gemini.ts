
import { GoogleGenAI, Type } from "@google/genai";
import { WebsiteCode } from "../types";

export const generateWebsite = async (
  apiKey: string,
  prompt: string,
  modelName: string,
  temperature: number,
  imageUrl?: string
): Promise<WebsiteCode> => {
  const ai = new GoogleGenAI({ apiKey });
  
  const systemInstruction = `
    You are an expert full-stack web developer. 
    Your task is to generate high-quality, modern, responsive static website code (HTML, CSS, JS) based on user descriptions.
    Always use modern layouts, nice typography, and clean design patterns.
    You must return a valid JSON object with three keys: "html", "css", and "js".
    The "html" should contain the structural content.
    The "css" should contain all the styles (do not include <style> tags).
    The "js" should contain all interactivity (do not include <script> tags).
    
    CRITICAL: Output ONLY the JSON. No conversational text.
  `;

  const parts: any[] = [{ text: prompt }];
  if (imageUrl) {
    const base64Data = imageUrl.split(',')[1];
    const mimeType = imageUrl.split(';')[0].split(':')[1];
    parts.unshift({
      inlineData: {
        data: base64Data,
        mimeType: mimeType
      }
    });
  }

  const response = await ai.models.generateContent({
    model: modelName,
    contents: { parts },
    config: {
      systemInstruction,
      temperature,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          html: { type: Type.STRING, description: "The HTML structure of the website." },
          css: { type: Type.STRING, description: "The CSS styles for the website." },
          js: { type: Type.STRING, description: "The JavaScript logic for the website." }
        },
        required: ["html", "css", "js"]
      }
    }
  });

  try {
    const result = JSON.parse(response.text || '{}');
    return result as WebsiteCode;
  } catch (err) {
    console.error("Failed to parse Gemini response as JSON", err);
    throw new Error("The AI returned an invalid response format. Please try again.");
  }
};

export const editWebsiteWithAI = async (
  apiKey: string,
  currentCode: WebsiteCode,
  instruction: string,
  modelName: string
): Promise<WebsiteCode> => {
  const ai = new GoogleGenAI({ apiKey });
  
  const systemInstruction = `
    You are an expert web developer editor.
    You are given existing HTML, CSS, and JS code for a website.
    A user wants to make specific changes.
    Apply the changes and return the complete updated code in the same JSON format: { "html": string, "css": string, "js": string }.
    
    Current HTML: ${currentCode.html}
    Current CSS: ${currentCode.css}
    Current JS: ${currentCode.js}

    Output ONLY the JSON.
  `;

  const response = await ai.models.generateContent({
    model: modelName,
    contents: `Change requested: ${instruction}`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          html: { type: Type.STRING },
          css: { type: Type.STRING },
          js: { type: Type.STRING }
        },
        required: ["html", "css", "js"]
      }
    }
  });

  return JSON.parse(response.text || '{}') as WebsiteCode;
};
