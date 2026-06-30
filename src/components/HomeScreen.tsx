import React from 'react';
import { Song } from '../data/musicLibrary';

interface HomeScreenProps {
  songs: Song[];
  currentSongIndex: number;
  isPlaying: boolean;
  onSelectSong: (index: number) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({
  songs,
  currentSongIndex,
  isPlaying,
  onSelectSong,
}) => {
  return (
    <div className="w-full px-6 pt-8 bg-[#0a0a0a] min-h-screen text-white select-none">
      
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Listen Now</h1>
        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#ff2d55] to-[#ff3b30] flex items-center justify-center text-sm font-bold shadow-md">
          NS
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-bold mb-4 text-white/90 tracking-tight">All Tracks</h2>
        <div className="space-y-3">
          {songs.map((song, index) => {
            const isCurrent = index === currentSongIndex;
            return (
              <div
                key={song.id}
                onClick={() => onSelectSong(index)}
                className={`flex items-center space-x-4 p-3 rounded-xl cursor-pointer transition-all border ${
                  isCurrent 
                    ? 'bg-[#ff2d55]/10 border-[#ff2d55]/30 shadow-lg shadow-[#ff2d55]/5' 
                    : 'bg-[#121212]/40 border-white/5 hover:bg-white/5'
                }`}
              >
                <div className="relative w-12 h-12 flex-shrink-0">
                  <img src={song.artwork} alt="" className="w-full h-full rounded-lg object-cover" />
                  {isCurrent && isPlaying && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-lg">
                      <span className="text-xs animate-bounce">🎵</span>
                    </div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0 text-left">
                  <h3 className={`text-sm font-semibold truncate ${isCurrent ? 'text-[#ff2d55]' : 'text-white'}`}>
                    {song.title}
                  </h3>
                  <p className="text-xs text-white/50 truncate mt-0.5">{song.artist}</p>
                </div>

                <div className="text-xs text-white/30 font-medium pr-1">
                  {song.album ? song.album : 'Single'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default HomeScreen;