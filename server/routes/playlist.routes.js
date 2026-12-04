import express from "express";
import Playlist from "../models/playlist.model.js";

const router = express.Router();

// Get all playlists for a user
router.get("/:userEmail", async (req, res) => {
    try {
        const playlists = await Playlist.find({ userEmail: req.params.userEmail }).sort({ createdAt: -1 });
        res.json(playlists);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a new playlist
router.post("/", async (req, res) => {
    const { userEmail, name } = req.body;
    try {
        const newPlaylist = new Playlist({ userEmail, name, songs: [] });
        await newPlaylist.save();
        res.status(201).json(newPlaylist);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Add a song to a playlist
router.post("/add-song", async (req, res) => {
    const { playlistId, song } = req.body;
    try {
        const playlist = await Playlist.findById(playlistId);
        if (!playlist) return res.status(404).json({ message: "Playlist not found" });

        // Check if song already exists in playlist
        if (playlist.songs.some(s => s.id === song.id)) {
            return res.status(400).json({ message: "Song already in playlist" });
        }

        playlist.songs.push(song);
        await playlist.save();
        res.json(playlist);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Remove a song from playlist
router.post("/remove-song", async (req, res) => {
    const { playlistId, songId } = req.body;
    try {
        const playlist = await Playlist.findById(playlistId);
        if (!playlist) return res.status(404).json({ message: "Playlist not found" });

        playlist.songs = playlist.songs.filter(s => s.id !== songId);
        await playlist.save();
        res.json(playlist);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete a playlist
router.delete("/:id", async (req, res) => {
    try {
        await Playlist.findByIdAndDelete(req.params.id);
        res.json({ message: "Playlist deleted" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

export default router;
