import React, { useState } from "react";
import { saveSong } from "../services/activityService";

const MusicPlayer = () => {
  const [currentSong, setCurrentSong] = useState(null);
  const [selectedEmotion, setSelectedEmotion] = useState(null); // user emotion

  const songs = [
    {
      id: "1",
      title: "Believer",
      artist: "Imagine Dragons",
      emotion: "angry",
      url: "/songs/believer.mp3"
    },
    {
      id: "2",
      title: "Perfect",
      artist: "Ed Sheeran",
      emotion: "happy",
      url: "/songs/perfect.mp3"
    },
    {
      id: "3",
      title: "Fix You",
      artist: "Coldplay",
      emotion: "sad",
      url: "/songs/fixyou.mp3"
    }
  ];

  const playSong = (song) => {
    console.log("🎵 UI Playing song:", song);

    setCurrentSong(song);

    // ✅ REAL DATA GOING TO DB
    saveSong({
      id: song.id,
      title: song.title,
      artist: song.artist,
      emotion: selectedEmotion || song.emotion // user emotion > song emotion
    });

    const audio = new Audio(song.url);
    audio.play();
  };

  return (
    <div>
      <h3>Music Player</h3>

      {/* Emotion Selection */}
      <div style={{ marginBottom: "15px" }}>
        <h4>Select Emotion:</h4>
        {["happy", "sad", "angry", "calm"].map((emo) => (
          <button
            key={emo}
            onClick={() => setSelectedEmotion(emo)}
            style={{
              marginRight: "10px",
              background: selectedEmotion === emo ? "green" : "gray",
              color: "white"
            }}
          >
            {emo}
          </button>
        ))}
      </div>

      {/* Songs */}
      {songs.map((song) => (
        <div key={song.id} style={{ marginBottom: "10px" }}>
          <p>
            🎵 {song.title} - {song.artist} ({song.emotion})
          </p>
          <button onClick={() => playSong(song)}>Play</button>
        </div>
      ))}

      {currentSong && (
        <div>
          <h4>Now Playing:</h4>
          <p>
            {currentSong.title} - {currentSong.artist}
          </p>
        </div>
      )}
    </div>
  );
};

export default MusicPlayer;
