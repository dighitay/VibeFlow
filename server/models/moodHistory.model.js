import mongoose from "mongoose";

const MoodHistorySchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        index: true
    },
    mood: {
        type: String,
        required: true
    },
    songs: [{
        title: String,
        artist: String,
        playedAt: { type: Date, default: Date.now }
    }],
    playedAt: {
        type: Date,
        default: Date.now
    }
});

const MoodHistory = mongoose.model("MoodHistory", MoodHistorySchema);

export default MoodHistory;
