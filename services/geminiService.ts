/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, GenerateContentResponse, Modality } from "@google/genai";

const fileToPart = async (file: File) => {
    const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = error => reject(error);
    });
    const { mimeType, data } = dataUrlToParts(dataUrl);
    return { inlineData: { mimeType, data } };
};

const dataUrlToParts = (dataUrl: string) => {
    const arr = dataUrl.split(',');
    if (arr.length < 2) throw new Error("Invalid data URL");
    const mimeMatch = arr[0].match(/:(.*?);/);
    if (!mimeMatch || !mimeMatch[1]) throw new Error("Could not parse MIME type from data URL");
    return { mimeType: mimeMatch[1], data: arr[1] };
}

const dataUrlToPart = (dataUrl: string) => {
    const { mimeType, data } = dataUrlToParts(dataUrl);
    return { inlineData: { mimeType, data } };
}

const handleApiResponse = (response: GenerateContentResponse): string => {
    if (response.promptFeedback?.blockReason) {
        const { blockReason, blockReasonMessage } = response.promptFeedback;
        const errorMessage = `Request was blocked. Reason: ${blockReason}. ${blockReasonMessage || ''}`;
        throw new Error(errorMessage);
    }

    // Find the first image part in any candidate
    for (const candidate of response.candidates ?? []) {
        const imagePart = candidate.content?.parts?.find(part => part.inlineData);
        if (imagePart?.inlineData) {
            const { mimeType, data } = imagePart.inlineData;
            return `data:${mimeType};base64,${data}`;
        }
    }

    const finishReason = response.candidates?.[0]?.finishReason;
    if (finishReason && finishReason !== 'STOP') {
        const errorMessage = `Image generation stopped unexpectedly. Reason: ${finishReason}. This often relates to safety settings.`;
        throw new Error(errorMessage);
    }
    const textFeedback = response.text?.trim();
    const errorMessage = `The AI model did not return an image. ` + (textFeedback ? `The model responded with text: "${textFeedback}"` : "This can happen due to safety filters or if the request is too complex. Please try a different image.");
    throw new Error(errorMessage);
};

const handleMultipleImagesApiResponse = (response: GenerateContentResponse): string[] => {
    if (response.promptFeedback?.blockReason) {
        const { blockReason, blockReasonMessage } = response.promptFeedback;
        const errorMessage = `Request was blocked. Reason: ${blockReason}. ${blockReasonMessage || ''}`;
        throw new Error(errorMessage);
    }

    const images: string[] = [];
    for (const candidate of response.candidates ?? []) {
        for (const part of candidate.content?.parts ?? []) {
            if (part.inlineData) {
                const { mimeType, data } = part.inlineData;
                images.push(`data:${mimeType};base64,${data}`);
            }
        }
    }
    
    if (images.length > 0) {
        return images;
    }
    
    const finishReason = response.candidates?.[0]?.finishReason;
    if (finishReason && finishReason !== 'STOP') {
        const errorMessage = `Image generation stopped unexpectedly. Reason: ${finishReason}. This often relates to safety settings.`;
        throw new Error(errorMessage);
    }
    const textFeedback = response.text?.trim();
    const errorMessage = `The AI model did not return any images. ` + (textFeedback ? `The model responded with text: "${textFeedback}"` : "This can happen due to safety filters or if the request is too complex. Please try a different image.");
    throw new Error(errorMessage);
};

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
const model = 'gemini-2.5-flash-image';

const config = {
    responseModalities: [Modality.IMAGE, Modality.TEXT],
};

export const generateModelImage = async (userImage: File): Promise<string> => {
    const userImagePart = await fileToPart(userImage);
    const prompt = "You are an expert fashion photographer AI. Transform the person in this image into a full-body fashion model photo suitable for an e-commerce website. The background must be a clean, neutral studio backdrop (light gray, #f0f0f0). The person should have a neutral, professional model expression. Preserve the person's identity, unique features, and body type, but place them in a standard, relaxed standing model pose. The final image must be photorealistic. Return ONLY the final image.";
    const response = await ai.models.generateContent({
        model,
        contents: { parts: [userImagePart, { text: prompt }] },
        config,
    });
    return handleApiResponse(response);
};

export const generateVirtualTryOnImage = async (modelImageUrl: string, garmentImage: File): Promise<string> => {
    const modelImagePart = dataUrlToPart(modelImageUrl);
    const garmentImagePart = await fileToPart(garmentImage);
    const prompt = `You are an expert virtual try-on AI. You will be given a 'model image' and a 'garment image'. Your task is to create a new photorealistic image where the person from the 'model image' is wearing the clothing from the 'garment image'.

**Crucial Rules:**
1.  **Complete Garment Replacement:** You MUST completely REMOVE and REPLACE the clothing item worn by the person in the 'model image' with the new garment. No part of the original clothing (e.g., collars, sleeves, patterns) should be visible in the final image.
2.  **Preserve the Model:** The person's face, hair, body shape, and pose from the 'model image' MUST remain unchanged.
3.  **Preserve the Background:** The entire background from the 'model image' MUST be preserved perfectly.
4.  **Apply the Garment:** Realistically fit the new garment onto the person. It should adapt to their pose with natural folds, shadows, and lighting consistent with the original scene.
5.  **Output:** Return ONLY the final, edited image. Do not include any text.`;
    const response = await ai.models.generateContent({
        model,
        contents: { parts: [modelImagePart, garmentImagePart, { text: prompt }] },
        config,
    });
    return handleApiResponse(response);
};

export const generatePoseVariation = async (tryOnImageUrl: string, poseInstruction: string): Promise<string> => {
    const tryOnImagePart = dataUrlToPart(tryOnImageUrl);
    const prompt = `You are an expert fashion photographer AI. Take this image and regenerate it from a different perspective. The person, clothing, and background style must remain identical. The new perspective should be: "${poseInstruction}". Return ONLY the final image.`;
    const response = await ai.models.generateContent({
        model,
        contents: { parts: [tryOnImagePart, { text: prompt }] },
        config,
    });
    return handleApiResponse(response);
};

export const generateOutfitVariations = async (baseOutfitUrl: string): Promise<string[]> => {
    const baseOutfitPart = dataUrlToPart(baseOutfitUrl);
    const prompt = `You are an expert fashion stylist AI. Take the person and their outfit in this image and generate 2 new, photorealistic images, each showing a different way to style the look.
    
    **Instructions for each new image:**
    1.  **Add ONE complementary item:** This could be a jacket, a handbag, sunglasses, a hat, a scarf, or other appropriate accessory.
    2.  **Maintain Identity:** The person, their pose, the core clothing items, and the background MUST remain identical to the original image.
    3.  **Realistic Integration:** The new item must be integrated seamlessly with realistic lighting, shadows, and fit.
    
    **Output:** Return ONLY the 2 generated images. Do not include any text or the original image.`;

    const response = await ai.models.generateContent({
        model,
        contents: { parts: [baseOutfitPart, { text: prompt }] },
        config,
    });

    return handleMultipleImagesApiResponse(response);
};

export const modifyModelAppearance = async (baseImageUrl: string, modificationPrompt: string): Promise<string> => {
    const baseImagePart = dataUrlToPart(baseImageUrl);
    const prompt = `You are an expert photo editor AI. Your task is to apply a specific modification to the person in the provided image while adhering to strict rules.

**Modification instruction:** "${modificationPrompt}".

**Crucial Rules:**
1.  **Preserve Identity:** The person's core facial features, ethnicity, and identity MUST remain unchanged.
2.  **Preserve Context:** The clothing, pose, background, and lighting of the original image MUST be perfectly preserved.
3.  **Apply Change Only:** Only apply the specific change requested in the modification instruction. Do not make any other alterations.
4.  **Output:** Return ONLY the final, edited image. Do not include any text.`;
      
    const response = await ai.models.generateContent({
        model,
        contents: { parts: [baseImagePart, { text: prompt }] },
        config,
    });

    return handleApiResponse(response);
};

export const replaceBackground = async (modelImageUrl: string, backgroundImageFile: File): Promise<string> => {
    const modelImagePart = dataUrlToPart(modelImageUrl);
    const backgroundImagePart = await fileToPart(backgroundImageFile);
    const prompt = `You are an expert photo editor AI. You are given a 'model image' and a 'background image'. Your task is to replace the background of the 'model image' with the 'background image'.
    
**Crucial Rules:**
1.  **Preserve the Model:** The person, their clothing, and their pose from the 'model image' must remain perfectly unchanged.
2.  **Composite Realistically:** The person must be realistically composited onto the new background. Ensure lighting, shadows, and edges are consistent and natural.
3.  **Output:** Return ONLY the final, edited image. Do not include any text.`;

    const response = await ai.models.generateContent({
        model,
        contents: { parts: [modelImagePart, backgroundImagePart, { text: prompt }] },
        config,
    });

    return handleApiResponse(response);
}