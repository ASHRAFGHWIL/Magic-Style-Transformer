import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

// Initialize the Gemini client
const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Generates a new image based on a source image and a text prompt.
 * Uses the `gemini-3-pro-image-preview` model for high-quality results.
 */
export const generateStyledImage = async (
  base64SourceImage: string,
  prompt: string
): Promise<string> => {
  if (!API_KEY) {
    throw new Error("مفتاح API غير موجود. يرجى التأكد من إعداد البيئة بشكل صحيح.");
  }

  // Helper function to retry requests
  const retryOperation = async (operation: () => Promise<string>, retries = 3, delay = 1000): Promise<string> => {
    try {
      return await operation();
    } catch (error: any) {
      if (retries > 0) {
        console.warn(`Retrying... attempts left: ${retries}. Error: ${error.message}`);
        await new Promise(resolve => setTimeout(resolve, delay));
        return retryOperation(operation, retries - 1, delay * 2);
      }
      throw error;
    }
  };

  return retryOperation(async () => {
    try {
      // Remove the data URL prefix if present (e.g., "data:image/jpeg;base64,")
      const base64Data = base64SourceImage.split(',')[1] || base64SourceImage;
      const mimeType = base64SourceImage.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+).*,.*/)?.[1] || 'image/jpeg';

      const response = await ai.models.generateContent({
        // Updated to Pro model for better adherence to complex prompts and high quality
        model: 'gemini-3-pro-image-preview',
        contents: {
          parts: [
             // Order matters: Image first for editing/transformation context
            {
              inlineData: {
                mimeType: mimeType,
                data: base64Data,
              },
            },
            {
              text: prompt,
            },
          ],
        },
        config: {
           // Request high quality output
           imageConfig: {
             imageSize: '2K'
           }
        }
      });

      // Check if candidates exist
      if (!response.candidates || response.candidates.length === 0) {
         console.error("No candidates returned. Response:", response);
         throw new Error("لم يتمكن النموذج من توليد الصورة. قد يكون المحتوى محظوراً لسبب أمني أو غير مدعوم.");
      }

      // Iterate through parts to find the image
      const parts = response.candidates[0].content?.parts;
      
      if (!parts || parts.length === 0) {
        throw new Error("استجابة النموذج فارغة. يرجى المحاولة مرة أخرى بصورة مختلفة.");
      }

      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
        }
      }

      // If text is returned but no image (sometimes happens if model refuses to gen image but explains why)
      const textPart = parts.find(p => p.text);
      if (textPart && textPart.text) {
          console.warn("Model returned text instead of image:", textPart.text);
          throw new Error("لم يقم النموذج بتوليد صورة. قد يكون الوصف غير متوافق مع سياسات السلامة.");
      }

      throw new Error("لم يتم العثور على بيانات الصورة في الاستجابة.");

    } catch (error: any) {
      console.error("Gemini API Error:", error);
      // Pass through user-friendly errors
      throw new Error(error.message || "حدث خطأ أثناء معالجة الصورة. الرجاء المحاولة مرة أخرى.");
    }
  });
};