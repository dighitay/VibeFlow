
import React, { useState, useEffect, useRef } from "react";
import {
  MOODS,
  LANGUAGES,
  ACTIVITIES,
  MoodType,
  DEFAULT_LANGUAGE,
  MOOD_VIDEOS,
} from "./constants.ts";
import { getMoodInsight } from "./services/ai.ts";
import { fetchMusic, fetchActivityMusic, searchMusic } from "./services/music.ts";
import { MoodCard } from "./components/MoodCard.tsx";
import { SongItem } from "./components/SongItem.tsx";
import { Visualizer } from "./components/Visualizer.tsx";
import { LanguageSelector } from "./components/LanguageSelector.tsx";
import { VideoCard } from "./components/VideoCard.tsx";
import { saveEmotion, saveSong, saveMoodHistory } from "./services/activityService.js";
import { ProfileModal, UserProfile } from "./components/ProfileModal.tsx";
import { MoodHistory } from "./components/MoodHistory.tsx";
import { EmotionStats } from "./components/EmotionStats.tsx";
import Auth from "./components/Auth.tsx";
import DailyMoodBanner from "./components/DailyMoodBanner.tsx";
import { fetchUserPlaylists, createPlaylist, addSongToPlaylist, removeSongFromPlaylist, deletePlaylist } from "./services/playlistService.js";
import { Logo } from "./components/Logo.tsx";




export default function App() {
  const [currentMood, setCurrentMood] = useState(MoodType.Happy);
  const [selectedLanguage, setSelectedLanguage] = useState(DEFAULT_LANGUAGE);
  const [activeActivity, setActiveActivity] = useState<string | null>(null);

  const [playlist, setPlaylist] = useState<any[]>([]);
  const [activityPlaylists, setActivityPlaylists] = useState<
    Record<string, any[]>
  >({});
  const [favorites, setFavorites] = useState<any[]>([]);
  const [history, setHistory] = useState<any[]>([]);


  const [viewMode, setViewMode] = useState<
    "home" | "visualizer" | "dashboard" | "liked" | "videos" | "search" | "playlist" | "history"
  >("home");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playingPlaylist, setPlayingPlaylist] = useState<any[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [insight, setInsight] = useState("VibeFlow initialized.");
  const [visibleCount, setVisibleCount] = useState(15);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [userPlaylists, setUserPlaylists] = useState<any[]>([]);
  const [selectedPlaylist, setSelectedPlaylist] = useState<any | null>(null);
  const [isCreatingPlaylist, setIsCreatingPlaylist] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [showPlaylistSelector, setShowPlaylistSelector] = useState<any | null>(null);

  // Auth & Profile State
  const [isAuth, setIsAuth] = useState(false);
  const [authStage, setAuthStage] = useState<'landing' | 'auth'>('landing');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [showProfile, setShowProfile] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const savedAuth = localStorage.getItem("vibeflow_auth");
    const savedUser = localStorage.getItem("vibeflow_user");

    if (savedAuth === "true") {
      setIsAuth(true);
      if (savedUser) setUser(JSON.parse(savedUser));
      else {
        // Default Dummy User if auth exists but no user data (migration)
        setUser({
          firstName: "User",
          lastName: "",
          username: "vibeflow_user",
          email: "",
          phone: "",
          avatar: "",
          theme: "dark"
        });
      }
    }

    setFavorites(JSON.parse(localStorage.getItem("vibeflow_favs") || "[]"));
    setHistory(JSON.parse(localStorage.getItem("vibeflow_hist") || "[]"));

    const audio = new Audio();
    audio.volume = volume;
    audio.crossOrigin = "anonymous";
    audioRef.current = audio;

    return () => {
      audio.pause();
    };
  }, []);

  useEffect(() => {
    if (!isAuth) return;
    const loadActivities = async () => {
      const results: Record<string, any[]> = {};
      await Promise.all(
        Object.entries(ACTIVITIES).map(async ([key, act]) => {
          results[key] = await fetchActivityMusic(act.query, selectedLanguage);
        }),
      );
      setActivityPlaylists(results);
    };
    loadActivities();
  }, [selectedLanguage, isAuth]);



  useEffect(() => {
    if (!isAuth) return;
    const load = async () => {
      setInsight("Curating your vibe...");
      const songs = await fetchMusic(currentMood, selectedLanguage);
      const text = await getMoodInsight(currentMood);
      setPlaylist(songs);
      setInsight(text);
      setVisibleCount(15); // Reset visible count on filter change
      if (viewMode === "home" && !activeActivity) setCurrentIndex(0);
    };
    load();

    if (user?.email) {
      loadUserPlaylists();
    }
  }, [currentMood, selectedLanguage, isAuth, user?.email]);

  const loadUserPlaylists = async () => {
    if (!user?.email) return;
    try {
      const p = await fetchUserPlaylists(user.email);
      setUserPlaylists(p);
    } catch (e) {
      console.error("Playlist load error:", e);
    }
  };

  const handleCreatePlaylist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlaylistName.trim() || !user?.email) return;
    try {
      await createPlaylist(user.email, newPlaylistName);
      setNewPlaylistName("");
      setIsCreatingPlaylist(false);
      loadUserPlaylists();
    } catch (e) {
      console.error("Playlist creation error:", e);
    }
  };

  const handleAddSongToPlaylist = async (playlistId: string, song: any) => {
    try {
      await addSongToPlaylist(playlistId, song);
      setShowPlaylistSelector(null);
      loadUserPlaylists();
    } catch (e) {
      console.error("Add song to playlist error:", e);
    }
  };

  const handleRemoveSongFromPlaylist = async (playlistId: string, songId: string) => {
    try {
      await removeSongFromPlaylist(playlistId, songId);
      if (selectedPlaylist?._id === playlistId) {
        setSelectedPlaylist((prev: any) => ({
          ...prev,
          songs: prev.songs.filter((s: any) => s.id !== songId)
        }));
      }
      loadUserPlaylists();
    } catch (e) {
      console.error("Remove song error:", e);
    }
  };

  const handleDeletePlaylist = async (playlistId: string) => {
    if (!window.confirm("Delete this playlist?")) return;
    try {
      await deletePlaylist(playlistId);
      if (selectedPlaylist?._id === playlistId) {
        setViewMode("home");
        setSelectedPlaylist(null);
      }
      loadUserPlaylists();
    } catch (e) {
      console.error("Delete playlist error:", e);
    }
  };

  const activePlaylist =
    viewMode === "liked"
      ? favorites
      : viewMode === "dashboard"
        ? history
        : activeActivity
          ? activityPlaylists[activeActivity] || []
          : playlist;

  const currentSong = playingPlaylist[currentIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onEnded = () =>
      setCurrentIndex((p) => (p + 1) % playingPlaylist.length);

    const onTimeUpdate = () => {
      if (!audio) return;
      setCurrentTime(audio.currentTime);
      if (audio.duration && isFinite(audio.duration)) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const onLoadedMetadata = () => {
      if (audio && audio.duration && isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
    };
  }, [playingPlaylist.length]);

  useEffect(() => {
    if (!currentSong || !audioRef.current) return;
    if (audioRef.current.src !== currentSong.url) {
      audioRef.current.src = currentSong.url;
      setCurrentTime(0);
      setProgress(0);
      if (isPlaying) {
        audioRef.current
          .play()
          .catch((e) => console.error("Playback error:", e));
      }
    }
    if (!currentSong) return;
    setHistory((prev) => {
      const filtered = prev.filter((s) => s.id !== currentSong.id);
      return [currentSong, ...filtered].slice(0, 20);
    });
  }, [currentSong?.id]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
      // Stop any playing video if music starts
      setPlayingVideoId(null);
    }
    else audioRef.current?.pause();
  }, [isPlaying]);

  const handleVideoPlay = async (videoId: string) => {
    setPlayingVideoId(videoId);
    if (isPlaying) {
      setIsPlaying(false);
    }
    // Also pause the audio element directly to be safe
    audioRef.current?.pause();

    const videoItem = {
      id: videoId,
      title: "Atmospheric Visuals",
      artist: `YouTube (${currentMood})`,
      cover: `https://img.youtube.com/vi/${videoId}/0.jpg`,
      url: `https://www.youtube.com/watch?v=${videoId}`,
      isVideo: true
    };

    // Add to local history
    setHistory((prev) => {
      const filtered = prev.filter((s) => s.id !== videoId);
      return [videoItem, ...filtered].slice(0, 20);
    });

    // 🔥 Save to MongoDB Mood History
    if (isAuth && user?.email) {
      saveMoodHistory(user.email, currentMood, {
        title: videoItem.title,
        artist: videoItem.artist
      });
    }

    await saveSong({
      id: videoId,
      title: videoItem.title,
      artist: videoItem.artist,
      emotion: currentMood
    });
  };

  const handleEmotionSelect = async (emotion: string) => {
    console.log("🧠 Emotion selected:", emotion);
    setCurrentMood(emotion as any);
    setActiveActivity(null);
    setVisibleCount(15);

    // 🔥 Save emotion to MongoDB
    await saveEmotion(emotion, 1);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setViewMode("search");
    const results = await searchMusic(searchQuery);
    setSearchResults(results);
    setIsSearching(false);
  };


  const toggleFavorite = (song: any) => {
    setFavorites((prev) => {
      const isFav = prev.some((f) => f.id === song.id);
      const newFavs = isFav
        ? prev.filter((f) => f.id !== song.id)
        : [song, ...prev];
      localStorage.setItem("vibeflow_favs", JSON.stringify(newFavs));
      return newFavs;
    });
  };

  const handlePlaySong = async (idx: number, list: any[]) => {
    const song = list[idx];

    if (song.isVideo) {
      setViewMode("videos");
      handleVideoPlay(song.id);
      return;
    }

    console.log("🎵 Playing song:", song.title, "Emotion:", currentMood);

    setPlayingPlaylist(list);
    setCurrentIndex(idx);
    setIsPlaying(true);

    // 🔥 Save song + mood history to MongoDB
    if (isAuth && user?.email) {
      const moodToSave = activeActivity ? `Activity: ${activeActivity}` : currentMood;
      saveMoodHistory(user.email, moodToSave, {
        title: song.title,
        artist: song.artist
      });
    }

    await saveSong({
      id: song.id,
      title: song.title,
      artist: song.artist,
      emotion: currentMood
    });
  };


  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      !audioRef.current ||
      !audioRef.current.duration ||
      !isFinite(audioRef.current.duration)
    )
      return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * audioRef.current.duration;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
    setProgress(percentage * 100);
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || !isFinite(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")} `;
  };

  const isCodingMode = activeActivity === "Coding";
  const accentColor = isCodingMode
    ? "#10B981"
    : MOODS[currentMood]?.color || "#1DB954";

  const handleAuthSuccess = (userData: UserProfile | { name: string; email: string }) => {
    let newUser: UserProfile;

    if ('username' in userData && 'phone' in userData) {
      // It's a full UserProfile from Auth
      newUser = userData as UserProfile;
    } else {
      // Fallback for partial data (should rarely happen now)
      const names = userData.name.split(' ');
      newUser = {
        firstName: names[0] || 'User',
        lastName: names.slice(1).join(' ') || '',
        username: userData.name.toLowerCase().replace(/\s/g, '_'),
        email: userData.email,
        phone: '',
        avatar: `https://ui-avatars.com/api/?name=${userData.name}&background=random`,
        theme: 'dark'
      };
    }

    setUser(newUser);
    setIsAuth(true);
    localStorage.setItem("vibeflow_auth", "true");
    localStorage.setItem("vibeflow_user", JSON.stringify(newUser));
  };

  const handleProfileUpdate = (updatedUser: UserProfile) => {
    setUser(updatedUser);
    localStorage.setItem("vibeflow_user", JSON.stringify(updatedUser));

    // Also update in the permanent users list
    const storedUsers = JSON.parse(localStorage.getItem('vibeflow_users') || '[]');
    const updatedUsersList = storedUsers.map((u: any) =>
      u.email === updatedUser.email ? { ...u, ...updatedUser } : u
    );
    localStorage.setItem('vibeflow_users', JSON.stringify(updatedUsersList));
  };

  const handleLogout = () => {
    setIsAuth(false);
    setAuthStage('landing');
    setUser(null);
    localStorage.removeItem("vibeflow_auth");
    localStorage.removeItem("vibeflow_user");
    setShowProfile(false);
  };

  if (!isAuth) {
    if (authStage === 'landing') {
      return (
        <div className="h-screen w-screen flex flex-col items-center justify-center bg-black p-6">
          <div className="glass p-16 rounded-[4rem] text-center max-w-lg border-zinc-800 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
            <div className="mx-auto mb-10 flex items-center justify-center animate-pulse">
              <Logo className="w-28 h-28" />
            </div>
            <h1 className="text-7xl font-black tracking-tighter mb-4">
              VibeFlow
            </h1>
            <p className="opacity-40 mb-12 text-lg font-medium">
              Your Mood. Your Rhythm. Your Project.
            </p>
            <button
              onClick={() => setAuthStage('auth')}
              className="w-full bg-white text-black py-5 rounded-full font-black text-xl uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              Launch Ecosystem
            </button>
          </div>
        </div>
      );
    } else {
      return (
        <div className="h-screen w-screen flex items-center justify-center bg-black p-6 relative overflow-hidden">
          {/* Bg elements */}
          <div className="absolute inset-0 z-0">
            <Visualizer
              audioElement={null}
              isPlaying={true}
              accentColor="#1DB954"
              mood="Happy"
              variant="particles"
            />
          </div>
          <Auth onAuthSuccess={handleAuthSuccess} />
          <button
            onClick={() => setAuthStage('landing')}
            className="absolute top-8 left-8 text-white/50 hover:text-white z-20 flex items-center gap-2"
          >
            ← Back
          </button>
        </div>
      );
    }
  }

  return (
    <div
      className={`h-screen w-screen flex flex-col bg-black transition-all duration-700 relative overflow-hidden ${isCodingMode ? "coding-mode" : ""} `}
    >
      {showProfile && user && (
        <ProfileModal
          user={user}
          onSave={handleProfileUpdate}
          onClose={() => setShowProfile(false)}
          onLogout={handleLogout}
        />
      )}
      {/* GLOBAL BACKGROUND PARTICLES */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-40">
        <Visualizer
          audioElement={audioRef.current}
          isPlaying={isPlaying}
          accentColor={accentColor}
          mood={currentMood}
          variant="particles"
        />
      </div>

      <div className="flex flex-1 overflow-hidden relative z-10">
        {/* SIDEBAR */}
        <nav className="w-64 bg-black/40 backdrop-blur-md flex flex-col p-6 gap-8 border-r border-white/5 hidden lg:flex">
          <div className="flex items-center gap-3 px-2">
            <Logo className="w-10 h-10" />
            <span className="text-2xl font-black tracking-tighter">
              VibeFlow
            </span>
          </div>

          <div className="px-2">
            <form onSubmit={handleSearch} className="relative group">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rhythm..."
                className="w-full bg-white/5 border border-white/5 rounded-xl py-2 pl-10 pr-4 text-xs font-bold focus:bg-white/10 focus:border-white/20 transition-all outline-none"
              />
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:opacity-100 transition-opacity"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </form>
          </div>

          <div className="flex flex-col gap-1">
            <button
              onClick={() => {
                setViewMode("home");
                setActiveActivity(null);
                setVisibleCount(15);
              }}
              className={`flex items-center gap-4 py-2 px-3 rounded-lg transition-all ${viewMode === "home" && !activeActivity ? "bg-white/10 opacity-100" : "opacity-60 hover:opacity-100"} `}
            >
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                <path d="M224,115.55V208a16,16,0,0,1-16,16H168a16,16,0,0,1-16-16V168a8,8,0,0,0-8-8H112a8,8,0,0,0-8,8v40a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V115.55a16,16,0,0,1,5.25-11.9l80-72.73a16,16,0,0,1,21.5,0l80,72.73A16,16,0,0,1,224,115.55Z"></path>
              </svg>
              <span className="font-bold">Home</span>
            </button>
            <button
              onClick={() => setViewMode("visualizer")}
              className={`flex items-center gap-4 py-2 px-3 rounded-lg transition-all ${viewMode === "visualizer" ? "bg-white/10 opacity-100" : "opacity-60 hover:opacity-100"} `}
            >
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                <path d="M208,40H48a16,16,0,0,0-16,16V200a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V56A16,16,0,0,0,208,40Zm-96,128V88l64,40Z"></path>
              </svg>
              <span className="font-bold">Visualizer</span>
            </button>
            <button
              onClick={() => setViewMode("dashboard")}
              className={`flex items-center gap-4 py-2 px-3 rounded-lg transition-all ${viewMode === "dashboard" ? "bg-white/10 opacity-100" : "opacity-60 hover:opacity-100"} `}
            >
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                <path d="M208,40H48a16,16,0,0,0-16,16V200a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V56A16,16,0,0,0,208,40Zm-16,144H64V128H192v56Zm0-72H64V56H192v56Z"></path>
              </svg>
              <span className="font-bold">Dashboard</span>
            </button>
            <button
              onClick={() => setViewMode("videos")}
              className={`flex items-center gap-4 py-2 px-3 rounded-lg transition-all ${viewMode === "videos" ? "bg-white/10 opacity-100" : "opacity-60 hover:opacity-100"} `}
            >
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                <path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm-16,160H56V56H200V200ZM164.75,121.27,112.93,86.49a8,8,0,0,0-12.27,7.18v64.66a8,8,0,0,0,12.27,7.18l51.82-34.78a8,8,0,0,0,0-14.46Z"></path>
              </svg>
              <span className="font-bold">Videos</span>
            </button>
            <button
              onClick={() => setViewMode("liked")}
              className={`flex items-center gap-4 py-2 px-3 rounded-lg transition-all ${viewMode === "liked" ? "bg-white/10 opacity-100" : "opacity-60 hover:opacity-100"} `}
            >
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                <path d="M128,216S28,160,28,92A52,52,0,0,1,128,72a52,52,0,0,1,100,20C228,160,128,216,128,216Z"></path>
              </svg>
              <span className="font-bold">Liked Songs</span>
            </button>
            <button
              onClick={() => setViewMode("history")}
              className={`flex items-center gap-4 py-2 px-3 rounded-lg transition-all ${viewMode === "history" ? "bg-white/10 opacity-100" : "opacity-60 hover:opacity-100"} `}
            >
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v40h48A8,8,0,0,1,192,128Z"></path>
              </svg>
              <span className="font-bold">History</span>
            </button>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-[10px] font-black uppercase tracking-widest opacity-30 px-3">
              Activities
            </p>
            {Object.entries(ACTIVITIES).map(([key, act]) => (
              <button
                key={key}
                onClick={() => {
                  setActiveActivity(key);
                  setViewMode("home");
                  setVisibleCount(15);
                }}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${activeActivity === key ? "bg-white/10" : "opacity-60 hover:opacity-100"} `}
                style={activeActivity === key ? { color: act.color } : {}}
              >
                <span className="text-xl">{act.emoji}</span>
                <span className="text-sm font-bold">{act.label} Mode</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between px-3">
              <p className="text-[10px] font-black uppercase tracking-widest opacity-30">
                My Playlists
              </p>
              <button
                onClick={() => setIsCreatingPlaylist(!isCreatingPlaylist)}
                className="opacity-40 hover:opacity-100 transition-opacity"
              >
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"></path>
                </svg>
              </button>
            </div>

            {isCreatingPlaylist && (
              <form onSubmit={handleCreatePlaylist} className="px-3">
                <input
                  autoFocus
                  type="text"
                  placeholder="Playlist name..."
                  value={newPlaylistName}
                  onChange={(e) => setNewPlaylistName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-1.5 px-3 text-xs font-bold outline-none focus:border-white/20"
                />
              </form>
            )}

            <div className="flex flex-col gap-1 max-h-[200px] overflow-y-auto custom-scrollbar">
              {userPlaylists.map((p) => (
                <button
                  key={p._id}
                  onClick={() => {
                    setSelectedPlaylist(p);
                    setViewMode("playlist");
                  }}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-left ${selectedPlaylist?._id === p._id && viewMode === "playlist" ? "bg-white/10" : "opacity-60 hover:opacity-100"}`}
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-xs">
                    📁
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold truncate">{p.name}</p>
                    <p className="text-[10px] opacity-40 font-black uppercase">{p.songs.length} Tracks</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto main-content bg-transparent p-8 relative">
          <div className="absolute top-16 right-20 z-50 flex gap-4">
            <LanguageSelector
              selected={selectedLanguage}
              options={LANGUAGES}
              onChange={(lang) => {
                setSelectedLanguage(lang);
                setVisibleCount(15);
              }}
              accentColor={accentColor}
            />
            <div
              onClick={() => setShowProfile(true)}
              className="w-10 h-10 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center font-black cursor-pointer hover:border-white transition-all overflow-hidden"
            >
              {user?.avatar ? (
                <img src={user.avatar} alt="User" className="w-full h-full object-cover" />
              ) : (
                <span>{user?.firstName?.[0] || 'U'}</span>
              )}
            </div>
          </div>


          <div className="flex flex-col gap-12 animate-slide-up pt-4">
            {/* Daily Mood Check-in Banner */}
            {(viewMode === "home" || viewMode === "dashboard") && (
              <DailyMoodBanner
                currentMood={currentMood}
                onSelectMood={handleEmotionSelect}
              />
            )}
            {viewMode === "visualizer" ? (
              <section className="relative h-[70vh] rounded-[3.5rem] overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center">
                <Visualizer
                  audioElement={audioRef.current}
                  isPlaying={isPlaying}
                  accentColor={accentColor}
                  mood={currentMood}
                  variant="particles"
                />
                <div className="relative z-10 text-center">
                  <div className="relative mb-10 inline-block">
                    <div className="absolute inset-[-100px]">
                      <Visualizer
                        audioElement={audioRef.current}
                        isPlaying={isPlaying}
                        accentColor={accentColor}
                        mood={currentMood}
                        variant="hero-circle"
                      />
                    </div>
                    <img
                      src={currentSong?.cover || ""}
                      className={`w-64 h-64 rounded-full object-cover shadow-2xl transition-all duration-700 ${isPlaying ? "scale-110 shadow-[0_0_80px_rgba(255,255,255,0.2)]" : "scale-100 opacity-50"} `}
                      alt=""
                    />
                  </div>
                  <h2 className="text-5xl font-black mb-4 text-white drop-shadow-lg">
                    {currentSong?.title}
                  </h2>
                  <p className="text-xl font-bold opacity-50 uppercase tracking-[0.3em] text-white">
                    {currentSong?.artist}
                  </p>
                </div>
              </section>
            ) : (
              <section className="relative p-12 md:p-24 rounded-[3.5rem] overflow-hidden group min-h-[480px] flex items-end shadow-2xl border border-white/5">
                <div className="absolute inset-0 transition-all duration-1000 opacity-60">
                  <Visualizer
                    audioElement={audioRef.current}
                    isPlaying={isPlaying}
                    accentColor={accentColor}
                    mood={currentMood}
                    variant="particles"
                  />
                </div>
                <div
                  className="absolute inset-0 bg-gradient-to-br transition-all duration-1000"
                  style={{
                    backgroundImage: `linear-gradient(to bottom right, ${accentColor}88, #000000)`,
                  }}
                />

                <div className="relative z-10 flex flex-col md:flex-row items-center md:items-end gap-16 md:gap-32 w-full">
                  <div className="relative w-56 h-56 flex-shrink-0 group-hover:scale-105 transition-transform duration-700">
                    <div className="absolute inset-[-100px] opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none z-0">
                      <Visualizer
                        audioElement={audioRef.current}
                        isPlaying={isPlaying}
                        accentColor={accentColor}
                        mood={currentMood}
                        variant="hero-circle"
                      />
                    </div>
                    <img
                      src={currentSong?.cover || ""}
                      className="w-full h-full rounded-3xl object-cover shadow-[0_30px_60px_rgba(0,0,0,0.6)] relative z-20 border border-white/20"
                      alt=""
                    />
                  </div>
                  <div className="flex-1 text-center md:text-left pb-4 relative z-10 md:pl-12">
                    <p className="text-xs font-black uppercase tracking-[0.5em] mb-4 opacity-70">
                      Curated Playlist
                    </p>
                    <h2 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter leading-none text-white drop-shadow-[0_15px_40px_rgba(0,0,0,0.6)]">
                      {activeActivity
                        ? `${selectedLanguage === "Global" ? "" : selectedLanguage} ${activeActivity} `
                        : `${selectedLanguage} ${currentMood} `}
                    </h2>
                    <div className="flex items-center gap-4 justify-center md:justify-start">
                      <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black font-black text-[12px] shadow-lg">
                        V
                      </div>
                      <p className="text-xl italic font-medium opacity-80">
                        "{insight}"
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            )}


            {viewMode === "home" && (
              <>
                <section>
                  <h3 className="text-2xl font-black mb-6 tracking-tight flex items-center gap-3">
                    Emotional Landscapes
                    <div className="h-px flex-grow bg-white/10"></div>
                  </h3>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                    {Object.entries(MOODS).map(([type, data]) => (
                      <MoodCard
                        key={type}
                        type={type}
                        data={data}
                        isSelected={currentMood === type && !activeActivity}
                        onSelect={(t) => handleEmotionSelect(t)}
                      />

                    ))}
                  </div>
                </section>

                <section>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-black tracking-tight">
                      {activeActivity
                        ? `${selectedLanguage} ${activeActivity} Radio`
                        : `Trending in ${selectedLanguage} `}
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
                    {activePlaylist.slice(0, visibleCount).map((s, i) => (
                      <SongItem
                        key={s.id + i}
                        song={s}
                        isCurrent={currentSong?.id === s.id}
                        isFavorite={favorites.some((f) => f.id === s.id)}
                        onPlay={() => handlePlaySong(i, activePlaylist)}
                        onToggleFavorite={() => toggleFavorite(s)}
                        onAddToPlaylist={() => setShowPlaylistSelector(s)}
                        accentColor={accentColor}
                      />
                    ))}
                  </div>
                  {activePlaylist.length > visibleCount && (
                    <div className="flex justify-center pb-48">
                      <button
                        onClick={() => setVisibleCount((prev) => prev + 15)}
                        className="px-10 py-4 glass rounded-full font-black text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-all border border-white/10 hover:bg-white/5"
                      >
                        View More {activeActivity || currentMood} Songs
                      </button>
                    </div>
                  )}
                  {activePlaylist.length === 0 && (
                    <div className="py-24 text-center glass rounded-[3rem] opacity-30 pb-48">
                      <p className="text-2xl font-black uppercase tracking-widest italic">
                        Searching for the rhythm...
                      </p>
                    </div>
                  )}
                </section>
              </>
            )}

            {viewMode === "dashboard" && user?.email && (
              <section className="pb-48 min-h-[50vh]">
                <div className="max-w-6xl mx-auto space-y-24">
                  <div className="text-center space-y-4">
                    <h2 className="text-6xl font-black tracking-tighter">Your Vibe Dashboard</h2>
                    <p className="text-white/40 font-bold uppercase tracking-[0.3em] text-sm">Real-time lifestyle & emotional metrics</p>
                  </div>

                  <div className="max-w-4xl mx-auto space-y-12">
                    <EmotionStats userEmail={user.email} accentColor={accentColor} />
                    <MoodHistory userEmail={user.email} accentColor={accentColor} />
                  </div>
                </div>
              </section>
            )}

            {viewMode === "history" && (
              <section className="pb-48 min-h-[50vh]">
                <div className="max-w-4xl mx-auto space-y-12">
                  <h3 className="text-4xl font-black tracking-tight flex items-center gap-4">
                    <span>Listening History</span>
                    <div className="h-px flex-grow bg-white/10"></div>
                  </h3>
                  {history.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {history.map((s, i) => (
                        <SongItem
                          key={s.id + i}
                          song={s}
                          isCurrent={currentSong?.id === s.id}
                          isFavorite={favorites.some((f) => f.id === s.id)}
                          onPlay={() => handlePlaySong(i, history)}
                          onToggleFavorite={() => toggleFavorite(s)}
                          onAddToPlaylist={() => setShowPlaylistSelector(s)}
                          accentColor={accentColor}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="py-24 text-center glass rounded-[3rem] opacity-30">
                      <p className="text-2xl font-black uppercase tracking-widest italic">Your history is a clean slate.</p>
                      <button
                        onClick={() => setViewMode("home")}
                        className="mt-6 px-10 py-4 bg-white/5 hover:bg-white/10 rounded-full text-xs font-black uppercase tracking-widest transition-all"
                      >
                        Start your first session
                      </button>
                    </div>
                  )}
                </div>
              </section>
            )}

            {viewMode === "liked" && (
              <section className="pb-48 min-h-[50vh]">
                <h3 className="text-4xl font-black mb-10 tracking-tight">Your Liked Songs</h3>
                {favorites.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {favorites.slice(0, visibleCount).map((s, i) => (
                      <SongItem
                        key={s.id + i}
                        song={s}
                        isCurrent={currentSong?.id === s.id}
                        isFavorite={true}
                        onPlay={() => handlePlaySong(i, favorites)}
                        onToggleFavorite={() => toggleFavorite(s)}
                        onAddToPlaylist={() => setShowPlaylistSelector(s)}
                        accentColor={accentColor}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="py-24 text-center glass rounded-[3rem] opacity-30">
                    <p className="text-2xl font-black uppercase tracking-widest italic">No favorites yet.</p>
                  </div>
                )}
              </section>
            )}

            {viewMode === "search" && (
              <section className="pb-48 min-h-[50vh]">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-4xl font-black tracking-tight">
                    Search Results
                    <span className="ml-4 text-sm font-bold opacity-30 uppercase tracking-widest italic">"{searchQuery}"</span>
                  </h3>
                </div>

                {isSearching ? (
                  <div className="py-24 text-center glass rounded-[3rem] opacity-30">
                    <p className="text-2xl font-black uppercase tracking-widest italic animate-pulse">Scanning the airwaves...</p>
                  </div>
                ) : searchResults.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {searchResults.map((s, i) => (
                      <SongItem
                        key={s.id + i}
                        song={s}
                        isCurrent={currentSong?.id === s.id}
                        isFavorite={favorites.some((f) => f.id === s.id)}
                        onPlay={() => {
                          setPlayingPlaylist(searchResults);
                          setCurrentIndex(i);
                          setIsPlaying(true);
                        }}
                        onToggleFavorite={() => toggleFavorite(s)}
                        accentColor={accentColor}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="py-24 text-center glass rounded-[3rem] opacity-30">
                    <p className="text-2xl font-black uppercase tracking-widest italic">No matches for this vibe.</p>
                  </div>
                )}
              </section>
            )}

            {viewMode === "playlist" && selectedPlaylist && (
              <section className="pb-48 min-h-[50vh]">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-[1.8rem] bg-white/5 flex items-center justify-center text-4xl shadow-2xl">
                      📁
                    </div>
                    <div>
                      <h3 className="text-4xl font-black tracking-tight">{selectedPlaylist.name}</h3>
                      <p className="text-sm font-bold opacity-40 uppercase tracking-widest">{selectedPlaylist.songs.length} Tracks • Created {new Date(selectedPlaylist.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeletePlaylist(selectedPlaylist._id)}
                    className="p-4 rounded-2xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all font-bold text-xs uppercase tracking-widest"
                  >
                    Delete Playlist
                  </button>
                </div>

                {selectedPlaylist.songs.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {selectedPlaylist.songs.map((s: any, i: number) => (
                      <SongItem
                        key={s.id + i}
                        song={s}
                        isCurrent={currentSong?.id === s.id}
                        isFavorite={favorites.some((f) => f.id === s.id)}
                        onPlay={() => handlePlaySong(i, selectedPlaylist.songs)}
                        onToggleFavorite={() => toggleFavorite(s)}
                        onAddToPlaylist={() => setShowPlaylistSelector(s)}
                        accentColor={accentColor}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="py-24 text-center glass rounded-[3rem] opacity-30">
                    <p className="text-2xl font-black uppercase tracking-widest italic">This playlist is empty.</p>
                    <button
                      onClick={() => setViewMode("home")}
                      className="mt-6 px-8 py-3 bg-white/10 hover:bg-white/20 rounded-full text-sm font-bold transition-all"
                    >
                      Explore Music
                    </button>
                  </div>
                )}
              </section>
            )}

            {viewMode === "videos" && (
              <section className="pb-48 min-h-[50vh]">
                <section className="mb-12">
                  <h3 className="text-2xl font-black mb-6 tracking-tight flex items-center gap-3">
                    Emotional Landscapes
                    <div className="h-px flex-grow bg-white/10"></div>
                  </h3>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                    {Object.entries(MOODS).map(([type, data]) => (
                      <MoodCard
                        key={type}
                        type={type}
                        data={data}
                        isSelected={currentMood === type && !activeActivity}
                        onSelect={(t) => handleEmotionSelect(t)}
                      />
                    ))}
                  </div>
                </section>

                {activeActivity ? (
                  <div className="py-24 text-center glass rounded-[3rem] opacity-30">
                    <p className="text-2xl font-black uppercase tracking-widest italic">
                      Video Mode not available for activities yet.
                    </p>
                    <button
                      onClick={() => setActiveActivity(null)}
                      className="mt-6 px-8 py-3 bg-white/10 hover:bg-white/20 rounded-full text-sm font-bold transition-all"
                    >
                      Switch to Mood Mode
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-4xl font-black mb-10 tracking-tight flex items-center gap-4">
                      <span>{currentMood} Vibes Visuals</span>
                      <div className="h-px flex-grow bg-white/10"></div>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {(MOOD_VIDEOS[currentMood]?.[selectedLanguage] ||
                        MOOD_VIDEOS[currentMood]?.["Global"] ||
                        MOOD_VIDEOS[currentMood]?.["English"] ||
                        [])?.map((videoId) => {
                          const videoItem = {
                            id: videoId,
                            title: "Atmospheric Visuals",
                            artist: `YouTube (${currentMood})`,
                            cover: `https://img.youtube.com/vi/${videoId}/0.jpg`,
                            url: `https://www.youtube.com/watch?v=${videoId}`,
                            isVideo: true
                          };
                          return (
                            <VideoCard
                              key={videoId}
                              videoId={videoId}
                              onPlay={handleVideoPlay}
                              playingVideoId={playingVideoId}
                              isFavorite={favorites.some(f => f.id === videoId)}
                              onToggleFavorite={(e) => {
                                e.stopPropagation();
                                toggleFavorite(videoItem);
                              }}
                            />
                          );
                        })}
                    </div>
                  </>
                )}
              </section>
            )}
          </div>
        </main>
      </div >

      <footer className="h-32 bg-black/60 backdrop-blur-3xl border-t border-white/5 flex flex-col relative z-[100] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{
            maskImage: 'radial-gradient(circle at 50% 50%, black 20%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 20%, transparent 80%)'
          }}>
          <Visualizer
            audioElement={audioRef.current}
            isPlaying={isPlaying}
            accentColor={accentColor}
            mood={currentMood}
            variant="full"
          />
        </div>

        <div className="w-full h-1 group/progress relative cursor-pointer z-[110] hover:h-4 transition-all duration-300 bg-white/5" onClick={handleSeek}>
          <div className="h-full relative transition-all duration-300" style={{ width: `${progress}%`, backgroundColor: accentColor, boxShadow: `0 0 20px ${accentColor}` }}>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full scale-0 group-hover/progress:scale-100 transition-transform shadow-[0_0_20px_white] z-30" />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-between px-8 gap-8 relative z-[120]">
          <div className="flex items-center gap-5 w-1/4 min-w-0">
            <div className="relative group flex-shrink-0">
              <img src={currentSong?.cover || ""} className="w-16 h-16 rounded-xl object-cover shadow-2xl border border-white/10 group-hover:scale-110 transition-transform duration-500" alt="" />
              {!isPlaying && currentSong && (
                <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center backdrop-blur-[2px]">
                  <svg width="24" height="24" fill="white" viewBox="0 0 256 256"><path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.75a16,16,0,0,1-24.32-13.51V40a16,16,0,0,1,24.32-13.51L232.4,114.49A15.74,15.74,0,0,1,240,128Z"></path></svg>
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-black text-sm truncate text-white drop-shadow-lg">{currentSong?.title || "Waiting..."}</p>
              <p className="text-xs font-bold opacity-50 truncate tracking-wide text-white drop-shadow-sm">{currentSong?.artist || "VibeFlow"}</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 flex-1 max-w-xl">
            <div className="flex items-center gap-10">
              <button onClick={() => setCurrentIndex((p) => (p - 1 + playingPlaylist.length) % playingPlaylist.length)} className="opacity-40 hover:opacity-100 transition-all hover:scale-125 active:scale-90 text-white">
                <svg width="26" height="26" fill="currentColor" viewBox="0 0 256 256"><path d="M208,40V216a8,8,0,0,1-12.48,6.64L51.49,134.64a8,8,0,0,1,0-13.28L195.52,33.36A8,8,0,0,1,208,40Z"></path></svg>
              </button>
              <button onClick={() => setIsPlaying(!isPlaying)} className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-[0_0_50px_rgba(255,255,255,0.4)]">
                {isPlaying ? (
                  <svg width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM112,48a16,16,0,0,0-16-16H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16Z"></path></svg>
                ) : (
                  <svg width="32" height="32" fill="currentColor" viewBox="0 0 256 256" className="ml-1.5"><path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.75a16,16,0,0,1-24.32-13.51V40a16,16,0,0,1,24.32-13.51L232.4,114.49A15.74,15.74,0,0,1,240,128Z"></path></svg>
                )}
              </button>
              <button onClick={() => setCurrentIndex((p) => (p + 1) % playingPlaylist.length)} className="opacity-40 hover:opacity-100 transition-all hover:scale-125 active:scale-90 text-white">
                <svg width="26" height="26" fill="currentColor" viewBox="0 0 256 256"><path d="M204.51,121.36,60.48,33.36A8,8,0,0,0,48,40V216a8,8,0,0,0,12.48,6.64l144.03-88a8,8,0,0,0,0-13.28Z"></path></svg>
              </button>
            </div>
            <div className="flex items-center gap-5 w-full px-2 justify-between">
              <span className="text-[10px] font-black opacity-60 w-14 text-white drop-shadow-md">{formatTime(currentTime)}</span>
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                <div className="w-2 h-2 rounded-full animate-pulse shadow-[0_0_10px_currentColor]" style={{ backgroundColor: accentColor, color: accentColor }} />
                <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-60 text-white">Mood Synthesis</span>
              </div>
              <span className="text-[10px] font-black opacity-60 w-14 text-right text-white drop-shadow-md">{formatTime(duration)}</span>
            </div>
          </div>

          <div className="flex items-center gap-6 w-1/4 justify-end">
            <button
              onClick={() => currentSong && setShowPlaylistSelector(currentSong)}
              className="opacity-40 hover:opacity-100 transition-all transform hover:scale-125 text-white"
              title="Add current song to playlist"
            >
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"></path>
              </svg>
            </button>
            <button onClick={() => currentSong && toggleFavorite(currentSong)} className={`transition-all transform hover:scale-125 ${favorites.some(f => f.id === currentSong?.id) ? 'text-red-500 scale-125 drop-shadow-[0_0_20px_rgba(239,68,68,0.7)]' : 'opacity-40 hover:opacity-100 text-white'}`}>
              <svg width="24" height="24" fill={favorites.some(f => f.id === currentSong?.id) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.5" viewBox="0 0 256 256">
                <path d="M128,216S28,160,28,92A52,52,0,0,1,128,72a52,52,0,0,1,100,20C228,160,128,216,128,216Z"></path>
              </svg>
            </button>
            <div className="flex items-center gap-4 w-40 group bg-white/5 p-2 rounded-2xl border border-white/10 hover:bg-white/10 transition-all backdrop-blur-sm">
              <svg width="20" height="20" fill="currentColor" className="opacity-40 group-hover:opacity-100 transition-opacity text-white" viewBox="0 0 256 256"><path d="M160,32V224a8,8,0,0,1-12.91,6.31L77.25,176H32a16,16,0,0,1-16-16V96A16,16,0,0,1,32,80H77.25l69.84-54.31A8,8,0,0,1,160,32Z"></path></svg>
              <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(e) => {
                const v = parseFloat(e.target.value);
                setVolume(v);
                if (audioRef.current) audioRef.current.volume = v;
              }} className="w-full accent-white h-1 bg-white/10 rounded-full cursor-pointer" />
            </div>
          </div>
        </div>
      </footer>

      {
        showPlaylistSelector && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-black/60 backdrop-blur-3xl animate-fade-in">
            <div className="max-w-md w-full glass rounded-[2.5rem] p-8 border border-white/10 shadow-2xl space-y-8">
              <div className="flex items-center justify-between">
                <h4 className="text-2xl font-black tracking-tight">Add to Playlist</h4>
                <button
                  onClick={() => setShowPlaylistSelector(null)}
                  className="p-2 hover:bg-white/5 rounded-full opacity-40 hover:opacity-100 transition-all"
                >
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 256 256"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"></path></svg>
                </button>
              </div>

              <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar">
                {userPlaylists.length > 0 ? (
                  userPlaylists.map((p) => (
                    <button
                      key={p._id}
                      onClick={() => handleAddSongToPlaylist(p._id, showPlaylistSelector)}
                      className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition-all text-left"
                    >
                      <span className="font-bold">{p.name}</span>
                      <span className="text-[10px] font-black opacity-30 uppercase">{p.songs.length} Tracks</span>
                    </button>
                  ))
                ) : (
                  <div className="text-center py-8 opacity-40 italic font-medium">
                    No playlists created yet.
                  </div>
                )}
              </div>

              <button
                onClick={() => {
                  setShowPlaylistSelector(null);
                  setIsCreatingPlaylist(true);
                }}
                className="w-full py-4 bg-white text-black rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl"
              >
                Create New Playlist
              </button>
            </div>
          </div>
        )
      }
    </div >
  );
}
