import React, { useState } from 'react';
import { Song } from '../data/musicLibrary';
import NowPlayingScreen from './NowPlayingScreen';
import LyricsPanel from './LyricsPanel'; // তোমার তৈরি লিরিক্স কম্পোনেন্ট

interface FullPlayerSheetProps {
  currentTrack: Song;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  togglePlayPause: () => void;
  onSeek: (time: number) => void;
  onNext: () => void;
  onPrev: () => void;
  onClose: () => void;
  isShuffle: boolean;
  toggleShuffle: () => void;
  favorites: number[];
  toggleFavorite: (id: number) => void;
}

const FullPlayerSheet: React.FC<FullPlayerSheetProps> = ({
  currentTrack,
  isPlaying,
  currentTime,
  duration,
  togglePlayPause,
  onSeek,
  onNext,
  onPrev,
  onClose,
  isShuffle,
  toggleShuffle,
  favorites,
  toggleFavorite,
}) => {
  // 🎤 লিরিক্স ওপেন/ক্লোজ করার স্টেট
  const [showLyrics, setShowLyrics] = useState(false);

  // লিরিক্সের ইনডেক্স ট্র্যাক করার জন্য একটি ডামি বা বেসিক ভ্যালু (তোমার LyricsPanel এর রিকোয়ারমেন্ট অনুযায়ী)
  const currentLyricIndex = 0; 

  return (
    <div className="fixed inset-0 bg-[#1e142a] z-[999] flex flex-col transition-all duration-500 ease-out pointer-events-auto">
      
      {/* Top Header Controls */}
      <div className="w-full flex justify-between items-center px-6 pt-6 pb-2 text-white relative z-[1000] pointer-events-auto">
        {/* ব্যাক বাটন */}
        <button 
          onClick={(e) => { e.stopPropagation(); onClose(); }}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 active:scale-90 transition-all cursor-pointer relative z-[1001]"
          type="button"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
            <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"/>
          </svg>
        </button>
        
        <span className="text-xs font-bold tracking-widest uppercase text-white/60 select-none">Now Playing</span>
        
        {/* 🎤 ডাইনামিক লিরিক্স বাটন */}
        <button 
          onClick={(e) => { e.stopPropagation(); setShowLyrics(!showLyrics); }}
          className={`w-10 h-10 flex items-center justify-center rounded-full active:scale-90 transition-all cursor-pointer relative z-[1001] text-lg ${
            showLyrics ? 'bg-[#ff2d55] text-white shadow-[0_0_15px_rgba(255,45,85,0.4)]' : 'bg-white/10 text-white/80 hover:bg-white/20'
          }`}
          type="button"
          title="Toggle Lyrics"
        >
          🎤
        </button>
      </div>

      {/* Main Content View */}
      <div className="flex-1 flex flex-col justify-center items-center w-full max-w-md mx-auto px-6 relative z-10">
        
        {/* লিরিক্স একটিভ থাকলে লিরিক্স প্যানেল দেখাবে, নাহলে নরমাল প্লেয়ার স্ক্রিন */}
        {showLyrics ? (
          <div className="w-full h-[70vh] overflow-y-auto animate-fade-in relative z-50 pointer-events-auto">
            {/* 🛠️ এখানে missing সব প্রপ্স নিখুঁতভাবে পাস করে দেওয়া হলো */}
            <LyricsPanel 
              song={currentTrack} 
              currentTime={currentTime} 
              isVisible={showLyrics}
              currentLyricIndex={currentLyricIndex}
              onClose={() => setShowLyrics(false)}
              onSeek={onSeek}
            />
          </div>
        ) : (
          <NowPlayingScreen
            song={currentTrack}
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            onSeek={onSeek}
            onNext={onNext}
            onPrev={onPrev}
            onPlayPause={togglePlayPause}
            isShuffle={isShuffle}
            toggleShuffle={toggleShuffle}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </div>
    </div>
  );
};

export default FullPlayerSheet;