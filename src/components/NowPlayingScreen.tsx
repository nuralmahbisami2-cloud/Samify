import React from 'react';
import { Song } from '../data/musicLibrary';

export interface NowPlayingScreenProps {
  song: Song;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  onNext: () => void;
  onPrev: () => void;
  onPlayPause: () => void;
  isShuffle: boolean;
  toggleShuffle: () => void;
  favorites: number[];
  toggleFavorite: (id: number) => void;
}

const NowPlayingScreen: React.FC<NowPlayingScreenProps> = ({
  song,
  isPlaying,
  currentTime,
  duration,
  onSeek,
  onNext,
  onPrev,
  onPlayPause,
  isShuffle,
  toggleShuffle,
  favorites,
  toggleFavorite,
}) => {
  
  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const isCurrentTrackFavorite = favorites.includes(song.id);

  return (
    <div className="w-full flex flex-col items-center justify-between py-6 select-none unique-player-root relative z-10">
      
      {/* 📀 Album Artwork */}
      <div className="w-64 h-64 sm:w-72 sm:h-72 my-4 relative block z-10">
        <img 
          src={song.artwork} 
          alt={song.title} 
          className={`w-full h-full object-cover rounded-2xl shadow-2xl transition-all duration-500 border border-white/10 ${
            isPlaying ? 'scale-100 shadow-[0_20px_40px_rgba(255,45,85,0.3)]' : 'scale-95 opacity-80'
          }`}
        />
      </div>

      {/* 🎵 Title, Artist & Favorite */}
      <div className="w-full px-6 flex justify-between items-center mt-4 relative z-20 pointer-events-auto">
        <div className="flex-1 min-w-0 text-left">
          <h2 className="text-2xl font-bold text-white truncate tracking-tight">{song.title}</h2>
          <p className="text-base text-white/50 truncate mt-0.5 font-medium">{song.artist}</p>
        </div>
        
        <button 
          onClick={(e) => { e.stopPropagation(); toggleFavorite(song.id); }}
          className="w-12 h-12 flex items-center justify-end text-2xl active:scale-90 transition-transform cursor-pointer relative z-30"
          type="button"
        >
          {isCurrentTrackFavorite ? (
            <span className="text-[#ff2d55]">❤️</span>
          ) : (
            <span className="text-white/40 hover:text-white/80">🤍</span>
          )}
        </button>
      </div>

      {/* 🎚️ Progress Seeker Slider (Strictly Isolated Container) */}
      <div className="w-full px-6 mt-6 relative z-20 pointer-events-auto block">
        <div className="w-full h-6 flex items-center relative">
          <input 
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={(e) => onSeek(Number(e.target.value))}
            className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#ff2d55] relative z-30"
            style={{
              background: `linear-gradient(to right, #ff2d55 0%, #ff2d55 ${(currentTime / (duration || 1)) * 100}%, rgba(255,255,255,0.1) ${(currentTime / (duration || 1)) * 100}%, rgba(255,255,255,0.1) 100%)`
            }}
          />
        </div>
        <div className="flex justify-between text-xs text-white/40 font-semibold mt-1 tabular-nums">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* 🎮 Core Controls (Z-Index Raised & Click Guaranteed) */}
      <div className="w-full flex justify-between items-center px-6 mt-6 max-w-sm relative z-30 pointer-events-auto">
        
        {/* Shuffle */}
        <button 
          onClick={(e) => { e.stopPropagation(); toggleShuffle(); }}
          className={`text-xl p-3 rounded-xl transition-all active:scale-95 cursor-pointer relative z-40 ${
            isShuffle ? 'text-[#ff2d55] bg-[#ff2d55]/10 font-bold opacity-100' : 'text-white/30 opacity-60'
          }`}
          type="button"
        >
          🔀
        </button>

        {/* Prev */}
        <button 
          onClick={(e) => { e.stopPropagation(); onPrev(); }} 
          className="text-white hover:text-white/80 active:scale-75 transition-transform p-2 cursor-pointer relative z-40" 
          type="button"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
        </button>

        {/* Play/Pause */}
        <button 
          onClick={(e) => { e.stopPropagation(); onPlayPause(); }} 
          className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center active:scale-90 hover:scale-105 transition-transform shadow-xl cursor-pointer relative z-40" 
          type="button"
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 ml-1"><path d="M8 5v14l11-7z"/></svg>
          )}
        </button>

        {/* Next */}
        <button 
          onClick={(e) => { e.stopPropagation(); onNext(); }} 
          className="text-white hover:text-white/80 active:scale-75 transition-transform p-2 cursor-pointer relative z-40" 
          type="button"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6z"/></svg>
        </button>

        <div className="text-white/20 text-xl p-3 select-none">🔈</div>
      </div>
    </div>
  );
};

export default NowPlayingScreen;