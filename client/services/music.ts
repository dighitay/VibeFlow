const REGION_MAP: Record<string, string> = {
  Hindi: "in",
  Punjabi: "in",
  Bengali: "in",
  Tamil: "in",
  Telugu: "in",
  Marathi: "in",
  Gujarati: "in",
  Malayalam: "in",
  Kannada: "in",
  Urdu: "in",
  Bhojpuri: "in",
  Odia: "in",
  Assamese: "in",
  Spanish: "es",
  English: "us",
  Global: "us",
};

export const fetchMusic = async (
  mood: string,
  language: string,
  genre: string = "All",
) => {
  const genreContext = genre !== "All" ? `${genre}` : "";
  const country = REGION_MAP[language] || "in";

  // Refine query based on language. For non-Indian languages, remove "bollywood"
  const isIndian = [
    "Hindi",
    "Punjabi",
    "Bengali",
    "Tamil",
    "Telugu",
    "Marathi",
    "Gujarati",
    "Malayalam",
    "Kannada",
    "Urdu",
    "Bhojpuri",
    "Odia",
    "Assamese",
  ].includes(language);
  const context = isIndian ? "bollywood hits" : "hits";

  const query = `${language} ${genreContext} ${mood.toLowerCase()} ${context}`;
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=100&country=${country}`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    return data.results
      .map((t: any) => ({
        id: String(t.trackId),
        title: t.trackName,
        artist: t.artistName,
        url: t.previewUrl,
        cover: t.artworkUrl100.replace("100x100", "600x600"),
      }))
      .filter((s: any) => s.url);
  } catch {
    return [];
  }
};

export const fetchActivityMusic = async (
  activityQuery: string,
  language: string,
) => {
  const country = REGION_MAP[language] || "in";
  const regionalQuery = `${language === "Global" ? "" : language} ${activityQuery}`;
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(regionalQuery)}&media=music&limit=100&country=${country}`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    return data.results
      .map((t: any) => ({
        id: String(t.trackId),
        title: t.trackName,
        artist: t.artistName,
        url: t.previewUrl,
        cover: t.artworkUrl100.replace("100x100", "600x600"),
      }))
      .filter((s: any) => s.url);
  } catch {
    return [];
  }
};

export const searchMusic = async (query: string) => {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=100`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    return data.results
      .map((t: any) => ({
        id: String(t.trackId),
        title: t.trackName,
        artist: t.artistName,
        url: t.previewUrl,
        cover: t.artworkUrl100.replace("100x100", "600x600"),
      }))
      .filter((s: any) => s.url);
  } catch {
    return [];
  }
};
