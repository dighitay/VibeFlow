import React from 'react';

interface PlayerProps {
  song: any;
  isPlaying: boolean;
  progress: number;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (e: any) => void;
  volume: number;
  onVolumeChange: (e: any) => void;
  accentColor: string;
  showLyrics: boolean;
  onToggleLyrics: () => void;
  isBuffering: boolean;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export const Player: React.FC<PlayerProps> = ({ 
  song, isPlaying, progress, onPlayPause, onNext, onPrev, onSeek, 
  volume, onVolumeChange, accentColor, showLyrics, onToggleLyrics, 
  isBuffering, isFavorite, onToggleFavorite 
}) => (
  <div className="glass p-8 md:p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
    <div className="absolute -right-20 -top-20 w-80 h-80 blur-[120px] opacity-20 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
    <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
      <div className="relative group">
        <img src={song.cover} className={`w-44 h-44 md:w-56 md:h-56 rounded-[2.5rem] shadow-2xl object-cover transition-all duration-1000 ${isPlaying ? 'scale-105 rotate-2 shadow-white/10' : 'scale-100 opacity-80'}`} alt={song.title} />
        {isBuffering && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-md rounded-[2.5rem]">
            <div className="w-10 h-10 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>
      
      <div className="flex-grow w-full">
        <div className="mb-6 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
            <h2 className="text-3xl md:text-4xl font-black truncate max-w-lg leading-tight">{song.title}</h2>
            <span className="px-3 py-1 bg-white bg-opacity-10 rounded-full text-[9px] font-black uppercase tracking-widest border border-white border-opacity-10 shadow-lg">VibeFlow Original</span>
          </div>
          <p className="text-lg font-bold opacity-40 uppercase tracking-[0.2em]">{song.artist}</p>
        </div>

        <div className="space-y-6">
          <div className="relative group">
            <input 
              type="range" 
              value={progress} 
              onChange={onSeek} 
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-white bg-opacity-10 accent-white transition-all hover:h-2"
              style={{ background: `linear-gradient(to right, white ${progress}%, rgba(255,255,255,0.1) ${progress}%)` }}
            />
          </div>
          
          <div className="flex items-center justify-center md:justify-between gap-8">
            <div className="flex items-center gap-4">
              <button 
                onClick={onToggleLyrics} 
                title="View Lyrics"
                className={`p-4 rounded-2xl transition-all ${showLyrics ? 'bg-white text-black shadow-xl scale-110' : 'bg-white bg-opacity-10 text-white opacity-60 hover:opacity-100 hover:bg-opacity-20 border border-white/10'}`}
              >
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 256 256"><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM184,96a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h96A8,8,0,0,1,184,96Zm0,32a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h96A8,8,0,0,1,184,128Zm0,32a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h96A8,8,0,0,1,184,160Z"></path></svg>
              </button>
              
              <button 
                onClick={onToggleFavorite} 
                title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                className={`p-4 rounded-2xl transition-all flex items-center justify-center gap-2 group relative shadow-lg ${
                  isFavorite 
                  ? 'bg-red-500 text-white scale-110 shadow-red-500/40 border-2 border-red-400' 
                  : 'bg-white/20 text-white border-2 border-white/40 hover:bg-white/30 hover:scale-105 active:scale-95'
                }`}
              >
                <svg 
                  width="24" 
                  height="24" 
                  fill={isFavorite ? 'currentColor' : 'none'} 
                  stroke="currentColor" 
                  strokeWidth="3" 
                  viewBox="0 0 256 256"
                  className={isFavorite ? 'drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]' : 'group-hover:scale-110 transition-transform text-white'}
                >
                  <path d="M128,216S28,160,28,92A52,52,0,0,1,128,72a52,52,0,0,1,100,20C228,160,128,216,128,216Z"></path>
                </svg>
                <span className={`text-[10px] font-black uppercase tracking-widest hidden md:block ${isFavorite ? 'text-white' : 'text-white'}`}>
                  {isFavorite ? 'Favorited' : 'Favorite'}
                </span>
              </button>
            </div>

            <div className="flex items-center gap-10">
              <button onClick={onPrev} className="opacity-50 hover:opacity-100 hover:scale-125 transition-all active:scale-90"><svg width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M208,40V216a8,8,0,0,1-12.48,6.64L51.49,134.64a8,8,0,0,1,0-13.28L195.52,33.36A8,8,0,0,1,208,40Z"></path></svg></button>
              <button onClick={onPlayPause} className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-90 transition-all ring-4 ring-white/10">
                {isPlaying ? <svg width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM112,48a16,16,0,0,0-16-16H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16Z"></path></svg> : <svg width="32" height="32" fill="currentColor" viewBox="0 0 256 256" className="ml-1"><path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.75a16,16,0,0,1-24.32-13.51V40a16,16,0,0,1,24.32-13.51L232.4,114.49A15.74,15.74,0,0,1,240,128Z"></path></svg>}
              </button>
              <button onClick={onNext} className="opacity-50 hover:opacity-100 hover:scale-125 transition-all active:scale-90"><svg width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M204.51,121.36,60.48,33.36A8,8,0,0,0,48,40V216a8,8,0,0,0,12.48,6.64l144.03-88a8,8,0,0,0,0-13.28Z"></path></svg></button>
            </div>

            <div className="hidden md:flex items-center gap-4 bg-black bg-opacity-20 px-6 py-3 rounded-full border border-white border-opacity-5">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 256 256" className="opacity-30"><path d="M160,32V224a8,8,0,0,1-12.91,6.31L77.25,176H32a16,16,0,0,1-16-16V96A16,16,0,0,1,32,80H77.25l69.84-54.31A8,8,0,0,1,160,32Z"></path></svg>
              <input type="range" min="0" max="1" step="0.01" value={volume} onChange={onVolumeChange} className="w-24 accent-white cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
