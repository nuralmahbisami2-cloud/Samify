import React from 'react';
import { Song } from '../data/musicLibrary';

interface MiniPlayerProps {
  currentTrack: Song;
  isPlaying: boolean;
  togglePlayPause: () => void;
  onNext: () => void; // 👈 নতুন প্রপ যোগ করা হলো
  onPress: () => void;
}

const MiniPlayer: React.FC<MiniPlayerProps> = ({
  currentTrack, isPlaying, togglePlayPause, onNext, onPress
}) => {
  return (
    <div className="h-16 w-full flex items-center justify-between px-4 cursor-pointer" onClick={onPress}>
      <div className="flex items-center space-x-3 min-w-0 flex-1">
        <img src={currentTrack.artwork} alt="" className="w-10 h-10 rounded-md object-cover flex-shrink-0" />
        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-semibold truncate text-white">{currentTrack.title}</h4>
          <p className="text-xs text-white/60 truncate">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center space-x-4" onClick={(e) => e.stopPropagation()}>
        <button onClick={togglePlayPause} className="w-8 h-8 flex items-center justify-center text-white active:scale-90 transition-transform">
          {isPlaying ? (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M8 5v14l11-7z"/></svg>
          )}
        </button>
        
        {/* 👈 নেক্সট বাটন সচল করা হলো */}
        <button onClick={onNext} className="w-8 h-8 flex items-center justify-center text-white active:scale-90 transition-transform">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
        </button>
      </div>
    </div>
  );
};

export default MiniPlayer;