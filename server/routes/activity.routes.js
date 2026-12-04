import express from "express";
import {
   saveEmotion,
   saveSong
} from "../controllers/activity.controller.js";
import {
   saveMoodHistory,
   getMoodHistory,
   getMoodStats
} from "../controllers/mood.controller.js";

const router = express.Router();

/* =========================
   Activity Tracking Routes
========================= */

// Save detected emotion
router.post("/emotion", saveEmotion);

// Save song played
router.post("/song", saveSong);

/* =========================
   Mood History Routes
========================= */

// Save mood selection
router.post("/mood/save", saveMoodHistory);

// Get user mood history
router.get("/mood/history", getMoodHistory);

// Get emotion-wise stats
router.get("/mood/stats", getMoodStats);

export default router;
