import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

// Initialize the Gemini client
const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Generates a new image based on a source image and a text prompt.
 * Uses the `gemini-2.5-flash-image` model which supports image input for editing tasks.
 */
export const generateStyledImage = async (
  base64SourceImage: string,
  prompt: string
): Promise<string> => {
  if (!API_KEY) {
    throw new Error("مفتاح API غير موجود. يرجى التأكد من إعداد البيئة بشكل صحيح.");
  }

  try {
    // Remove the data URL prefix if present (e.g., "data:image/jpeg;base64,")
    const base64Data = base64SourceImage.split(',')[1] || base64SourceImage;
    const mimeType = base64SourceImage.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+).*,.*/)?.[1] || 'image/jpeg';

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data,
            },
          },
        ],
      },
      // Using config to ensure we get a good response, though image generation
      // parameters like `imageConfig` are specific to generation-only models usually.
      // For editing via generateContent with flash-image, standard config applies.
    });

    // Iterate through parts to find the image
    const parts = response.candidates?.[0]?.content?.parts;
    
    if (!parts) {
      throw new Error("لم يتم تلقي أي استجابة من النموذج.");
    }

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
      }
    }

    throw new Error("لم يتم العثور على صورة في استجابة النموذج.");

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "حدث خطأ أثناء معالجة الصورة.");
  }
};