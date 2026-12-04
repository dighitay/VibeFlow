import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import activityRoutes from "./routes/activity.routes.js";
import playlistRoutes from "./routes/playlist.routes.js";

dotenv.config();
connectDB();

const app = express();

/* ===== MIDDLEWARE ===== */
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

/* ===== ROUTES ===== */
app.use("/api/activity", activityRoutes);
app.use("/api/playlists", playlistRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

/* ===== SERVER ===== */
const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
