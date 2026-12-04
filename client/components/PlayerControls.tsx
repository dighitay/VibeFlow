
import React from 'react';
import { Song } from '../types';

interface PlayerControlsProps {
  song: Song;
  isPlaying: boolean;
  isBuffering: boolean;
  progress: number;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (e: React.ChangeEvent<HTMLInputElement>) => void;
  volume: number;
  onVolumeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isShuffle: boolean;
  onToggleShuffle: () => void;
  accentColor: string;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent) => void;
  showLyrics: boolean;
  onToggleLyrics: () => void;
}

const PlayerControls: React.FC<PlayerControlsProps> = ({
  song,
  isPlaying,
  isBuffering,
  progress,
  onPlayPause,
  onNext,
  onPrev,
  onSeek,
  volume,
  onVolumeChange,
  isShuffle,
  onToggleShuffle,
  accentColor,
  isFavorite,
  onToggleFavorite,
  showLyrics,
  onToggleLyrics
}) => {
  return (
    <div className="w-full flex flex-col items-stretch transition-all duration-500 animate-[fadeIn_0.5s_ease-out]">
      {/* Primary Player Card */}
      <div className={`glass p-8 md:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden transition-all duration-500 flex flex-col justify-center`}>
        <div 
          className="absolute -right-20 -top-20 w-80 h-80 blur-[120px] opacity-25 pointer-events-none rounded-full transition-all duration-1000" 
          style={{ backgroundColor: accentColor }} 
        />
        
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 w-full relative z-10">
          <div className="relative w-40 h-40 md:w-52 md:h-52 flex-shrink-0">
            <img 
              src={song.cover} 
              alt={song.title} 
              className={`w-full h-full object-cover rounded-[2rem] shadow-2xl border border-white border-opacity-20 transition-all duration-700 ${isPlaying ? 'scale-105 rotate-1' : 'scale-100'}`}
            />
            {isBuffering && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-md rounded-[2rem]">
                <div className="w-10 h-10 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </div>

          <div className="flex-grow min-w-0 w-full text-center md:text-left flex flex-col">
            <div className="mb-6">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-2">
                <h2 className="text-2xl md:text-4xl font-black text-white leading-tight line-clamp-2" title={song.title}>
                  {song.title}
                </h2>
                {song.mood && (
                  <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-white border-opacity-10 shadow-lg">
                    {song.mood}
                  </span>
                )}
              </div>
              <p className="text-base md:text-xl font-bold text-white text-opacity-40 tracking-widest uppercase">{song.artist}</p>
            </div>

            <div className="mb-8 relative group">
              <div className="flex justify-between text-[10px] font-black text-white text-opacity-30 uppercase tracking-[0.3em] mb-2 px-1">
                <span>Vibe Flow</span>
                <span>{Math.floor(progress)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="0.01"
                value={progress}
                onChange={onSeek}
                style={{ background: `linear-gradient(to right, white ${progress}%, rgba(255,255,255,0.1) ${progress}%)` }}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-white hover:h-2 transition-all shadow-sm"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-between gap-6">
              <div className="flex items-center gap-3">
                <button onClick={onToggleShuffle} title="Shuffle Playback" className={`p-3 rounded-2xl transition-all hover:scale-110 active:scale-90 ${isShuffle ? 'bg-white text-black shadow-xl' : 'text-white text-opacity-40 hover:bg-white hover:bg-opacity-10'}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>
                </button>
                <button 
                  onClick={onToggleLyrics} 
                  title="Toggle Lyrics" 
                  className={`p-3 rounded-2xl transition-all hover:scale-110 active:scale-90 ${showLyrics ? 'bg-white text-black shadow-xl' : 'text-white text-opacity-40 hover:bg-white hover:bg-opacity-10'}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM184,96a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h96A8,8,0,0,1,184,96Zm0,32a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h96A8,8,0,0,1,184,128Zm0,32a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h96A8,8,0,0,1,184,160Z"></path></svg>
                </button>
                <button 
                  onClick={onToggleFavorite} 
                  title="Mark as Favorite"
                  className={`p-3 rounded-2xl transition-all transform hover:scale-150 active:scale-95 ${isFavorite ? 'text-red-500 drop-shadow-[0_0_12px_rgba(239,68,68,0.6)]' : 'text-white text-opacity-60 hover:text-opacity-100 hover:bg-white hover:bg-opacity-10'}`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.5" viewBox="0 0 256 256"><path d="M128,216S28,160,28,92A52,52,0,0,1,128,72a52,52,0,0,1,100,20C228,160,128,216,128,216Z"></path></svg>
                </button>
              </div>

              <div className="flex items-center gap-6">
                <button onClick={onPrev} className="p-3 text-white opacity-50 hover:opacity-100 transition-all transform hover:scale-125"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M208,40V216a8,8,0,0,1-12.48,6.64L51.49,134.64a8,8,0,0,1,0-13.28L195.52,33.36A8,8,0,0,1,208,40Z"></path></svg></button>
                <button 
                  onClick={onPlayPause} 
                  className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 active:scale-95 shadow-[0_15px_40px_rgba(255,255,255,0.3)] transition-all"
                >
                  {isPlaying ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM112,48a16,16,0,0,0-16-16H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16Z"></path></svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256" className="ml-1.5"><path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.75a16,16,0,0,1-24.32-13.51V40a16,16,0,0,1,24.32-13.51L232.4,114.49A15.74,15.74,0,0,1,240,128Z"></path></svg>
                  )}
                </button>
                <button onClick={onNext} className="p-3 text-white opacity-50 hover:opacity-100 transition-all transform hover:scale-125"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M204.51,121.36,60.48,33.36A8,8,0,0,0,48,40V216a8,8,0,0,0,12.48,6.64l144.03-88a8,8,0,0,0,0-13.28Z"></path></svg></button>
              </div>

              <div className="flex items-center gap-4 bg-black bg-opacity-30 px-5 py-2.5 rounded-full border border-white border-opacity-5">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" className="opacity-40"><path d="M160,32V224a8,8,0,0,1-12.91,6.31L77.25,176H32a16,16,0,0,1-16-16V96A16,16,0,0,1,32,80H77.25l69.84-54.31A8,8,0,0,1,160,32Z"></path></svg>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={onVolumeChange}
                  style={{ background: `linear-gradient(to right, white ${volume * 100}%, rgba(255,255,255,0.1) ${volume * 100}%)` }}
                  className="w-20 md:w-28 h-1 rounded-full appearance-none cursor-pointer accent-white"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerControls;
