import React, { useState } from 'react';
import { Song } from '../data/musicLibrary';

interface Props {
  songs: Song[];
  currentSongIndex: number;
  isPlaying: boolean;
  onSelectSong: (index: number) => void;
}

const categories = [
  { label: 'Pop', gradient: 'from-pink-700 to-rose-500', emoji: '🎤' },
  { label: 'Hip-Hop', gradient: 'from-yellow-700 to-amber-500', emoji: '🎧' },
  { label: 'Electronic', gradient: 'from-purple-700 to-violet-500', emoji: '🎛️' },
  { label: 'R&B', gradient: 'from-red-800 to-red-600', emoji: '🎶' },
  { label: 'Rock', gradient: 'from-gray-700 to-gray-500', emoji: '🎸' },
  { label: 'Jazz', gradient: 'from-amber-800 to-amber-600', emoji: '🎺' },
  { label: 'Classical', gradient: 'from-blue-800 to-blue-600', emoji: '🎻' },
  { label: 'Ambient', gradient: 'from-teal-700 to-cyan-500', emoji: '🌊' },
];

const SearchScreen: React.FC<Props> = ({ songs, currentSongIndex, isPlaying, onSelectSong }) => {
  const [query, setQuery] = useState('');

  const results = query.length > 0
    ? songs.filter(s =>
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.artist.toLowerCase().includes(query.toLowerCase()) ||
        s.album.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-28" style={{ scrollbarWidth: 'none' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-4">
        <h1 className="text-white font-bold text-3xl tracking-tight mb-5">Search</h1>
        <div className="relative">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
              <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35" strokeLinecap="round"/>
            </svg>
          </div>
          <input
            type="text"
            placeholder="Artists, songs, or podcasts"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full glass rounded-xl pl-11 pr-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-white/20 bg-transparent"
            autoFocus={false}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            </button>
          )}
        </div>
      </div>

      {query.length > 0 ? (
        /* ── Search Results ── */
        <div className="flex-1 px-5">
          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40">
              <span className="text-4xl mb-3">🔍</span>
              <p className="text-white/40 text-sm">No results for "{query}"</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <p className="text-white/40 text-xs mb-2">{results.length} results</p>
              {results.map(song => {
                const realIdx = songs.indexOf(song);
                const isCurrentSong = realIdx === currentSongIndex;
                return (
                  <button
                    key={song.id}
                    onClick={() => onSelectSong(realIdx)}
                    className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all active:scale-[0.98] ${
                      isCurrentSong ? 'bg-white/10' : 'active:bg-white/5'
                    }`}
                  >
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                     // উর্ধ্বতন কোডের সাথে সামঞ্জস্য রেখে এই লাইনে 'artwork' করা হলো:
<img src={song.artwork || "https://via.placeholder.com/150"} alt={song.album} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <p className={`font-semibold text-sm line-clamp-1 ${isCurrentSong ? 'text-[#ff2d55]' : 'text-white'}`}>
                        {song.title}
                      </p>
                      <p className="text-white/50 text-xs">{song.artist}</p>
                    </div>
                    {isCurrentSong && isPlaying && (
                      <div className="flex items-end gap-0.5 h-4 flex-shrink-0">
                        <div className="w-0.5 bg-[#ff2d55] rounded-full eq-bar1" style={{ height: '4px' }} />
                        <div className="w-0.5 bg-[#ff2d55] rounded-full eq-bar2" style={{ height: '10px' }} />
                        <div className="w-0.5 bg-[#ff2d55] rounded-full eq-bar3" style={{ height: '6px' }} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* ── Browse Categories ── */
        <div className="px-5">
          <p className="text-white font-bold text-lg mb-3">Browse Categories</p>
          <div className="grid grid-cols-2 gap-3">
            {categories.map(cat => (
              <button
                key={cat.label}
                className={`bg-gradient-to-br ${cat.gradient} rounded-2xl p-5 flex items-center justify-between active:scale-95 transition-transform shadow-lg`}
              >
                <span className="text-white font-bold text-sm">{cat.label}</span>
                <span className="text-3xl">{cat.emoji}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchScreen;
