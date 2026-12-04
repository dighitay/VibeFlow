import UserActivity from "../models/userActivity.model.js";

/* Save Emotion */
export const saveEmotion = async (req, res) => {
  try {
    const { sessionId, emotion, confidence } = req.body;

    let user = await UserActivity.findOne({ sessionId });

    if (!user) {
      user = new UserActivity({ sessionId, emotions: [], songsPlayed: [] });
    }

    user.emotions.push({ emotion, confidence });
    await user.save();

    res.status(200).json({ success: true, message: "Emotion saved" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

/* Save Song */
export const saveSong = async (req, res) => {
  try {
    const { sessionId, title, artist, emotionCategory, songId } = req.body;

    let user = await UserActivity.findOne({ sessionId });

    if (!user) {
      user = new UserActivity({ sessionId, emotions: [], songsPlayed: [] });
    }

    user.songsPlayed.push({
      title,
      artist,
      emotionCategory,
      songId
    });

    await user.save();

    res.status(200).json({ success: true, message: "Song saved" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
