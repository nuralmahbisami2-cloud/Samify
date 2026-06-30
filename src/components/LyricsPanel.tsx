import React from 'react';
import { Song } from '../data/musicLibrary';

interface Props {
  song: Song | null;
  isVisible: boolean;
  currentTime: number;
  currentLyricIndex: number;
  onClose: () => void;
  onSeek: (time: number) => void;
}

const LyricsPanel: React.FC<Props> = ({
  song,
  isVisible,
  currentLyricIndex,
  onClose,
  onSeek,
}) => {
  if (!isVisible || !song) return null;

  // লিরিক্স যদি খালি স্ট্রিং হয় বা অ্যারে না হয়, তবে একটি সেফ মেসেজ দেখাবে
  // ✅ সঠিক এবং ১০০% টাইপ-সেফ কোড:
const hasLyrics = song.lyrics && Array.isArray(song.lyrics);
const lyricsArray = hasLyrics ? (song.lyrics as unknown as any[]) : [];

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col text-white transition-transform duration-500 ease-out"
      style={{
        transform: isVisible ? 'translateY(0)' : 'translateY(100%)',
        // Safe Gradient Fallback: গ্রাডিয়েন্ট না থাকলে ডার্ক গ্রে ব্যাকগ্রাউন্ড নিবে
        background: song?.gradient && song.gradient.length >= 2
          ? `linear-gradient(to bottom, ${song.gradient[0]}ee, ${song.gradient[1]}ff)`
          : `linear-gradient(to bottom, #1f1f1f, #0a0a0a)`,
      }}
    >
      {/* Close/Pull-down Button */}
      <div className="w-full flex justify-between items-center px-6 pt-4 pb-2">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-white/50 uppercase tracking-wider font-semibold">Lyrics</p>
          <h3 className="text-lg font-bold truncate">{song.title}</h3>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/80 active:scale-90 transition-transform"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Lyrics Display Area */}
      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6 max-w-[430px] mx-auto w-full flex flex-col justify-center">
        {hasLyrics ? (
          lyricsArray.map((line, index) => (
            <button
              key={index}
              onClick={() => onSeek(line.time)}
              className={`text-left text-2xl font-bold tracking-tight transition-all duration-300 block w-full focus:outline-none ${
                currentLyricIndex === index
                  ? 'text-white scale-100 opacity-100'
                  : 'text-white/40 scale-95 opacity-50 hover:opacity-70'
              }`}
            >
              {line.text}
            </button>
          ))
        ) : (
          <div className="text-center text-white/40 italic py-12">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12 mx-auto mb-3 opacity-60">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
            </svg>
            <p className="text-base font-medium">Lyrics not available for this track</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LyricsPanel;