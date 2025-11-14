
import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";
import { ImageData } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const extractImageData = (response: GenerateContentResponse): ImageData | null => {
    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.inlineData) {
            return {
                base64: part.inlineData.data,
                mimeType: part.inlineData.mimeType,
            };
        }
    }
    return null;
};

export const generateGardenImage = async (prompt: string): Promise<ImageData | null> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: prompt }],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });
        return extractImageData(response);
    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error("Failed to generate garden image. Please check your prompt and API key.");
    }
};

export const editGardenImage = async (prompt: string, currentImage: ImageData): Promise<ImageData | null> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: currentImage.base64,
                            mimeType: currentImage.mimeType,
                        },
                    },
                    {
                        text: prompt,
                    },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });
        return extractImageData(response);
    } catch (error) {
        console.error("Error editing image:", error);
        throw new Error("Failed to edit garden image. The model may not be able to fulfill this request.");
    }
};
