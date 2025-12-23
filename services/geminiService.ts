import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";
import { TradeResponse, Platform, Mode } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeAndTranslate = async (
  inputText: string, 
  platform: Platform,
  mode: Mode,
  sourceLang: string,
  targetLang: string
): Promise<TradeResponse> => {
  if (!inputText.trim()) {
    throw new Error("内容不能为空");
  }

  const userPrompt = `
    Operation Mode: ${mode === Mode.OUTBOUND ? 'Translate/Tone Variation' : 'Client Message Analysis'}
    Target Platform: ${platform}
    Source Language: ${sourceLang}
    Target Language: ${targetLang}
    
    Content:
    ${inputText}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview', // FAST MODEL
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        temperature: 0.4, // Lower temperature for more stable translations
      },
    });

    const text = response.text;
    if (!text) throw new Error("AI 未返回内容");

    const parsed = JSON.parse(text);
    // Force the mode to what was requested to ensure UI consistency
    return { ...parsed, mode } as TradeResponse;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("处理失败，请检查网络或稍后重试。");
  }
};