import MoodHistory from "../models/moodHistory.model.js";

/* Save Mood Entry */
export const saveMoodHistory = async (req, res) => {
    try {
        const { email, mood, song } = req.body;

        if (!email || !mood) {
            return res.status(400).json({ success: false, message: "Email and mood are required" });
        }

        // Grouping logic: find if an entry for this mood exists in the last 15 minutes
        const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000);
        let entry = await MoodHistory.findOne({
            email,
            mood,
            playedAt: { $gte: fifteenMinutesAgo }
        }).sort({ playedAt: -1 });

        if (entry && song) {
            // Append song if not already in the session (to avoid duplicates if effect re-runs)
            const isDuplicate = entry.songs.some(s => s.title === song.title && s.artist === song.artist);
            if (!isDuplicate) {
                entry.songs.push(song);
                await entry.save();
            }
            return res.status(200).json({ success: true, entry });
        } else {
            // Create new entry
            const newEntry = new MoodHistory({
                email,
                mood,
                songs: song ? [song] : []
            });
            await newEntry.save();
            return res.status(201).json({ success: true, entry: newEntry });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

/* Get Recent Mood History */
export const getMoodHistory = async (req, res) => {
    try {
        const { email } = req.query;

        if (!email) {
            return res.status(400).json({ success: false, message: "Email is required" });
        }

        const history = await MoodHistory.find({ email })
            .sort({ playedAt: -1 })
            .limit(10); // Fetch last 10 records

        res.status(200).json({ success: true, history });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

/* Get Emotion-wise Listening Statistics */
export const getMoodStats = async (req, res) => {
    try {
        const { email } = req.query;
        if (!email) {
            return res.status(400).json({ success: false, message: "Email is required" });
        }

        const stats = await MoodHistory.aggregate([
            { $match: { email: email } },
            {
                $group: {
                    _id: "$mood",
                    playCount: { $sum: 1 }, // Counting how many times this mood was selected/active
                    totalSongs: { $sum: { $size: { $ifNull: ["$songs", []] } } } // Total songs played in this mood
                }
            },
            { $sort: { totalSongs: -1 } }
        ]);

        res.status(200).json({ success: true, stats });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
