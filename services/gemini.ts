import { GoogleGenAI } from "@google/genai";
import { ShirtStyle, BackgroundStyle } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Converts a File object to a Base64 string.
 */
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to convert file to base64'));
      }
    };
    reader.onerror = (error) => reject(error);
  });
};

/**
 * Generates a professional LinkedIn photo using Gemini.
 */
export const generateProfessionalPhoto = async (
  base64Image: string,
  shirt: ShirtStyle,
  background: BackgroundStyle
): Promise<string> => {
  
  // Extract the actual base64 data (remove data:image/jpeg;base64, prefix)
  const base64Data = base64Image.split(',')[1];
  const mimeType = base64Image.substring(base64Image.indexOf(':') + 1, base64Image.indexOf(';'));

  const prompt = `
    Act as a professional photo editor. 
    Task: Transform this photo into a high-quality LinkedIn profile picture.
    
    Instructions:
    1. KEEP the person's face, facial expression, head shape, and skin tone EXACTLY as they are in the original image. Identity preservation is the highest priority.
    2. CHANGE the outfit to a ${shirt}. The fit should be professional and natural.
    3. CHANGE the background to a ${background}. The background should be slightly blurred (bokeh) to keep focus on the subject.
    4. Ensure the lighting on the face matches the new background and outfit for a realistic composition.
    5. The output must be photorealistic, high resolution, and professional.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt
          },
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          }
        ]
      },
      config: {
        // Using default parameters for balanced creativity and fidelity
        temperature: 0.4, 
      }
    });

    // Parse response to find the generated image
    // The model might return text and then the image, or just the image.
    // We scan all parts for inlineData.
    if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image generated in the response.");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};