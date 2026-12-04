import mongoose from "mongoose";

const PlaylistSchema = new mongoose.Schema({
    userEmail: {
        type: String,
        required: true,
        index: true
    },
    name: {
        type: String,
        required: true
    },
    songs: [{
        id: String,
        title: { type: String, required: true },
        artist: String,
        cover: String,
        url: String
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Playlist = mongoose.model("Playlist", PlaylistSchema);
export default Playlist;
