import mongoose from "mongoose";

/* ========== Emotion Schema ========== */
const EmotionSchema = new mongoose.Schema({
  emotion: {
    type: String,
    required: true
  },
  confidence: {
    type: Number,   // emotion detection confidence
    default: 0
  },
  detectedAt: {
    type: Date,
    default: Date.now
  }
});

/* ========== Song Schema ========== */
const SongSchema = new mongoose.Schema({
  songId: {
    type: String
  },
  title: {
    type: String,
    required: true
  },
  artist: {
    type: String
  },
  emotionCategory: {
    type: String   // happy, sad, calm, angry etc
  },
  playedAt: {
    type: Date,
    default: Date.now
  }
});

/* ========== User Activity Schema ========== */
const UserActivitySchema = new mongoose.Schema({
  sessionId: {
    type: String,   // anonymous session tracking
    required: true
  },

  emotions: [EmotionSchema],

  songsPlayed: [SongSchema],

  deviceInfo: {
    type: String
  },

  ipAddress: {
    type: String
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

const UserActivity = mongoose.model("UserActivity", UserActivitySchema);

export default UserActivity;
