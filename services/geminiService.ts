import { GoogleGenAI } from "@google/genai";

const getApiKey = () => {
    const key = process.env.API_KEY;
    if (!key) {
        throw new Error("API_KEY environment variable not set");
    }
    return key;
};


let ai: GoogleGenAI | null = null;
const getAi = () => {
    if (!ai) {
        ai = new GoogleGenAI({ apiKey: getApiKey() });
    }
    return ai;
};


export const getMotivationalQuote = async (): Promise<string> => {
  try {
    const genAI = getAi();
    const result = await genAI.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: 'أنشئ رسالة تحفيزية قصيرة (جملة أو جملتين)، ملهمة ومشجعة لشخص أكمل مهمة للتو.'
    });
    return result.text;
  } catch (error) {
    console.error("Error fetching motivational quote:", error);
    // Provide a fallback quote in case of an API error
    return "اكتملت المهمة! تفانيك ملهم. استمر في العمل الرائع!";
  }
};