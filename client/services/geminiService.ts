
import { GoogleGenAI, Type } from "@google/genai";
import { MoodType, Song } from "../types";

export const getMoodInsight = async (mood: MoodType): Promise<string> => {
  // Use process.env.API_KEY directly as per @google/genai guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The user is feeling ${mood.toLowerCase()}. Provide a single, poetic, encouraging sentence (under 15 words) that perfectly captures this vibe.`,
      config: {
        temperature: 0.8,
      }
    });
    return response.text?.trim() || "Embrace the rhythm of your heart.";
  } catch (error) {
    return "Let the music guide your journey.";
  }
};

export const getLyrics = async (title: string, artist: string): Promise<string> => {
  // Use process.env.API_KEY directly as per @google/genai guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide the lyrics for the song "${title}" by "${artist}". 
      CRITICAL: You MUST include estimated timestamps at the start of every line in [mm:ss] format based on standard song structures (e.g., [00:15] Lyrics here). 
      If exact lyrics are unavailable, provide a poetic interpretation in the same timestamped format.
      Return ONLY the timestamped lyrics.`,
      config: {
        temperature: 0.5,
      }
    });
    return response.text?.trim() || "Lyrics are taking a moment to find the rhythm...";
  } catch (error) {
    return "The words are lost in the melody for now.";
  }
};

export const analyzeSongMoods = async (songs: Partial<Song>[]): Promise<Record<string, MoodType>> => {
  // Use process.env.API_KEY directly as per @google/genai guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const songList = songs.map(s => `${s.title} by ${s.artist}`).join(", ");
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Classify each of these songs into one of these moods: Happy, Sad, Relaxed, Energetic, Romantic, Focused. 
      Songs: ${songList}
      Return ONLY a JSON array of mood strings in the exact same order as the input.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    
    const moods = JSON.parse(response.text || "[]");
    const result: Record<string, MoodType> = {};
    songs.forEach((song, index) => {
      if (song.id) result[song.id] = (moods[index] as MoodType) || MoodType.Happy;
    });
    return result;
  } catch (error) {
    console.error("Mood analysis error:", error);
    return {};
  }
};
