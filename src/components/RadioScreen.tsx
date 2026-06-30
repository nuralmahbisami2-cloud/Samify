import React from 'react';

const stations = [
  { name: 'Apple Music 1', host: 'Zane Lowe', genre: 'New Music · Global', gradient: 'from-red-900 to-rose-700', emoji: '🎙️', live: true },
  { name: 'Apple Music Hits', host: 'Various DJs', genre: 'Pop Hits · All Era', gradient: 'from-pink-900 to-fuchsia-700', emoji: '🌟', live: true },
  { name: 'Apple Music Country', host: 'Bobby Bones', genre: 'Country · Folk', gradient: 'from-amber-900 to-orange-700', emoji: '🎸', live: false },
  { name: 'Chill FM', host: 'Auto-DJ', genre: 'Lo-fi · Chill Beats', gradient: 'from-blue-900 to-cyan-700', emoji: '🌊', live: false },
  { name: 'Deep Space Radio', host: 'Auto-DJ', genre: 'Ambient · Electronic', gradient: 'from-indigo-900 to-violet-700', emoji: '🚀', live: false },
];

const RadioScreen: React.FC = () => {
  return (
    <div className="flex flex-col h-full overflow-y-auto pb-28" style={{ scrollbarWidth: 'none' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-6">
        <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-1">Tune In</p>
        <h1 className="text-white font-bold text-3xl tracking-tight">Radio</h1>
      </div>

      {/* Featured Station */}
      <div className="px-5 mb-6">
        <div className="relative rounded-3xl overflow-hidden h-44 bg-gradient-to-br from-red-800 to-rose-600 shadow-2xl">
          <div className="absolute inset-0 flex flex-col justify-end p-5">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              <span className="text-red-300 text-xs font-bold uppercase tracking-widest">Live Now</span>
            </div>
            <p className="text-white font-bold text-2xl">Apple Music 1</p>
            <p className="text-white/70 text-sm">Global Hit Radio · Hosted by Zane Lowe</p>
          </div>
          <div className="absolute top-5 right-5">
            <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center active:scale-90 transition-transform">
              <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
            </button>
          </div>
          {/* Decorative circles */}
          <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/5" />
          <div className="absolute -bottom-8 -left-4 w-40 h-40 rounded-full bg-black/10" />
          <span className="absolute top-4 right-20 text-6xl opacity-10">🎙️</span>
        </div>
      </div>

      {/* All Stations */}
      <div className="px-5">
        <h2 className="text-white font-bold text-lg mb-3">All Stations</h2>
        <div className="flex flex-col gap-3">
          {stations.map((station, idx) => (
            <button
              key={idx}
              className={`w-full flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-r ${station.gradient} bg-opacity-30 active:scale-[0.98] transition-transform`}
            >
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-2xl">
                {station.emoji}
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2">
                  <p className="text-white font-semibold text-sm">{station.name}</p>
                  {station.live && (
                    <span className="text-[10px] font-bold bg-red-500 text-white px-1.5 py-0.5 rounded-full uppercase tracking-wide">
                      Live
                    </span>
                  )}
                </div>
                <p className="text-white/60 text-xs">{station.host}</p>
                <p className="text-white/40 text-xs">{station.genre}</p>
              </div>
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5 text-white/40 flex-shrink-0">
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RadioScreen;
