const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5001"
).replace(/\/$/, "");

const API_URL = `${API_BASE_URL}/api/activity`;

/* Session ID generator */
const getSessionId = () => {
  let sessionId = localStorage.getItem("sessionId");
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem("sessionId", sessionId);
  }
  return sessionId;
};

/* Save Emotion */
export const saveEmotion = async (emotion, confidence = 1) => {
  console.log("🔥 saveEmotion called:", emotion, confidence);

  try {
    const res = await fetch(`${API_URL}/emotion`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        sessionId: getSessionId(),
        emotion,
        confidence
      })
    });

    const data = await res.json();
    console.log("✅ Emotion saved:", data);
  } catch (err) {
    console.error("❌ Emotion save error:", err);
  }
};

/* Save Song */
export const saveSong = async (song) => {
  console.log("🔥 saveSong called:", song);

  try {
    const res = await fetch(`${API_URL}/song`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        sessionId: getSessionId(),
        songId: song.id,
        title: song.title,
        artist: song.artist,
        emotionCategory: song.emotion
      })
    });

    const data = await res.json();
    console.log("✅ Song saved:", data);
  } catch (err) {
    console.error("❌ Song save error:", err);
  }
};

/* Save Mood History */
export const saveMoodHistory = async (email, mood, song) => {
  try {
    await fetch(`${API_URL}/mood/save`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, mood, song })
    });
  } catch (err) {
    console.error("❌ Mood history save error:", err);
  }
};

/* Get Mood History */
export const getMoodHistory = async (email) => {
  try {
    const res = await fetch(`${API_URL}/mood/history?email=${email}`);
    const data = await res.json();
    return data.history || [];
  } catch (err) {
    console.error("❌ Mood history fetch error:", err);
    return [];
  }
};

/* Get Emotion Stats */
export const getMoodStats = async (email) => {
  try {
    const res = await fetch(`${API_URL}/mood/stats?email=${email}`);
    const data = await res.json();
    return data.stats || [];
  } catch (err) {
    console.error("❌ Mood stats fetch error:", err);
    return [];
  }
};
