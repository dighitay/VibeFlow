import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY as string);

export const getMoodInsight = async (mood: string) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Give a short motivational message for a person feeling ${mood}.`;

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ]
    });

    return result.response.text();
  } catch (error) {
    console.error("❌ Gemini Error:", error);
    return "Stay calm. Everything will be okay 🌱";
  }
};
