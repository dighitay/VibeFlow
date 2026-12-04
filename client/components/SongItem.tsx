import React from "react";

interface SongItemProps {
  song: any;
  isCurrent: boolean;
  isFavorite: boolean;
  onPlay: () => void;
  onToggleFavorite: () => void;
  onAddToPlaylist?: () => void;
  accentColor: string;
}

export const SongItem: React.FC<SongItemProps> = ({
  song,
  isCurrent,
  isFavorite,
  onPlay,
  onToggleFavorite,
  onAddToPlaylist,
  accentColor,
}) => (
  <div
    className={`flex items-center justify-between p-4 rounded-[1.8rem] transition-all duration-300 group ${isCurrent ? "glass shadow-2xl scale-[1.02] border-l-8" : "bg-white bg-opacity-5 hover:bg-opacity-10"}`}
    style={isCurrent ? { borderLeftColor: accentColor } : {}}
  >
    <button
      onClick={onPlay}
      className="flex items-center justify-start gap-6 flex-grow min-w-0 text-left"
    >
      <img
        src={song.cover}
        className="w-16 h-16 rounded-2xl flex-shrink-0 object-cover shadow-lg group-hover:rotate-3 transition-transform"
        alt={song.title}
      />
      <div className="min-w-0 text-left flex flex-col">
        <p
          className={`font-black truncate text-left ${isCurrent ? "text-white" : "text-white text-opacity-80"}`}
        >
          {song.title}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-xs font-bold opacity-30 uppercase tracking-widest truncate text-left">
            {song.artist}
          </p>
          {song.isVideo && (
            <span className="px-2 py-0.5 rounded-md bg-white/10 text-[8px] font-black uppercase tracking-tighter text-white/40 border border-white/5">Video</span>
          )}
        </div>
      </div>
    </button>
    <div className="flex items-center gap-2 flex-shrink-0">
      {onAddToPlaylist && (
        <button
          onClick={onAddToPlaylist}
          className="p-3 rounded-xl opacity-40 hover:opacity-100 hover:bg-white hover:bg-opacity-5 transition-all"
          title="Add to Playlist"
        >
          <svg width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
            <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"></path>
          </svg>
        </button>
      )}
      <button
        onClick={onToggleFavorite}
        className={`p-3 rounded-xl transition-all ${isFavorite ? "text-red-500 bg-red-500 bg-opacity-10 scale-110 shadow-lg" : "opacity-40 hover:opacity-100 hover:bg-white hover:bg-opacity-5"}`}
      >
        <svg
          width="20"
          height="20"
          fill={isFavorite ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 256 256"
        >
          <path d="M128,216S28,160,28,92A52,52,0,0,1,128,72a52,52,0,0,1,100,20C228,160,128,216,128,216Z"></path>
        </svg>
      </button>
    </div>
  </div>
);
