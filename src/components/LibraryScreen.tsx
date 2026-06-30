import React from 'react';
import { Song } from '../data/musicLibrary';

interface Props {
  songs: Song[];
  currentSongIndex: number;
  onSelectSong: (index: number) => void;
}

const LibraryScreen: React.FC<Props> = ({ songs, currentSongIndex, onSelectSong }) => {
  return (
    <div className="flex-1 overflow-y-auto pb-32 px-4 pt-4 text-white">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6 px-1">Library</h1>

      {/* Stats/Quick Actions Placeholder */}
      <div className="grid grid-cols-2 gap-4 mb-8 px-1">
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1">Total Tracks</p>
          <p className="text-2xl font-bold text-[#ff453a]">{songs.length}</p>
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between">
          <p className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1">Status</p>
          <p className="text-sm font-semibold text-green-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Ready
          </p>
        </div>
      </div>

      {/* Playlist Tracks Grid / List */}
      <div>
        <h2 className="text-xl font-bold mb-4 px-1">All Downloaded</h2>
        <div className="space-y-1">
          {songs.map((song, index) => (
            <button
              key={song.id}
              onClick={() => onSelectSong(index)}
              className={`w-full flex items-center gap-4 p-2 rounded-xl transition-colors text-left ${
                currentSongIndex === index ? 'bg-white/10' : 'hover:bg-white/5'
              }`}
            >
              {/* Album Art Cover with Safe Fallback */}
              <div className="w-12 h-12 rounded-lg overflow-hidden relative flex-shrink-0 bg-neutral-800 shadow-md">
                <img
                  src={song.artwork || "https://via.placeholder.com/300x300?text=No+Cover"}
                  alt={song.title}
                  className="w-full h-full object-cover"
                />
                {/* Safe Gradient Overlay fallback to prevent crashes */}
                <div 
                  className="absolute inset-0 opacity-40"
                  style={{
                    background: song?.gradient && song.gradient.length >= 2
                      ? `linear-gradient(135deg, ${song.gradient[0]}, ${song.gradient[1]})`
                      : 'transparent'
                  }}
                />
              </div>

              {/* Meta Info */}
              <div className="flex-1 min-w-0">
                <p className={`font-medium truncate ${currentSongIndex === index ? 'text-[#ff453a]' : 'text-white'}`}>
                  {song.title}
                </p>
                <p className="text-sm text-white/60 truncate">{song.artist}</p>
                {song.album && song.album !== "Unknown Album" && (
                  <p className="text-xs text-white/40 truncate mt-0.5">{song.album}</p>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LibraryScreen;