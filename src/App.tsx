import { useState } from 'react';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import MiniPlayer from './components/MiniPlayer';
import FullPlayerSheet from './components/FullPlayerSheet';
import HomeScreen from './components/HomeScreen';
import BottomNav from './components/BottomNav'; 
import { myMusicLibrary, Song } from './data/musicLibrary'; 

export default function App() {
  const player = useAudioPlayer();
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'search' | 'albums' | 'favorites'>('home'); 
  const [searchQuery, setSearchQuery] = useState('');

  const currentSongIndex = player.currentTrack 
    ? myMusicLibrary.findIndex((s: Song) => s.id === player.currentTrack.id) 
    : -1;

  const handleSelectSong = (index: number) => {
    const selectedSong = myMusicLibrary[index];
    if (selectedSong) {
      player.setCurrentTrack(selectedSong);
    }
  };

  const filteredSongs = myMusicLibrary.filter(song => 
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const albums = Array.from(new Set(myMusicLibrary.map(song => song.album || "Single"))).filter(Boolean);
  const favoriteSongs = myMusicLibrary.filter(song => player.favorites.includes(song.id));

  return (
    <div className="h-screen w-screen bg-[#0a0a0a] text-white relative flex flex-col overflow-hidden select-none">
      
      {/* মেইন কন্টেন্ট ভিউ */}
      <div className="flex-1 h-full overflow-y-auto pb-36">
        
        {/* 🏠 HOME TAB */}
        {activeTab === 'home' && (
          <HomeScreen 
            songs={myMusicLibrary} 
            currentSongIndex={currentSongIndex} 
            isPlaying={player.isPlaying}
            onSelectSong={handleSelectSong}
          />
        )}

        {/* 💽 ALBUMS TAB */}
        {activeTab === 'albums' && (
          <div className="p-6 bg-[#0a0a0a] min-h-full text-left">
            <h1 className="text-3xl font-extrabold text-white mb-6 tracking-tight">Albums</h1>
            <div className="grid grid-cols-2 gap-4 max-w-xl">
              {albums.map((albumName, idx) => {
                const albumFirstSong = myMusicLibrary.find(s => s.album === albumName) || myMusicLibrary[0];
                return (
                  <div 
                    key={idx}
                    className="bg-[#1c1c1e]/60 p-3 rounded-2xl border border-white/5 active:scale-95 transition-all cursor-pointer group"
                    onClick={() => {
                      const songIndex = myMusicLibrary.findIndex(s => s.id === albumFirstSong.id);
                      if (songIndex !== -1) handleSelectSong(songIndex);
                    }}
                  >
                    <img src={albumFirstSong.artwork} alt="" className="aspect-square w-full rounded-xl object-cover mb-2" />
                    <h3 className="font-bold text-sm truncate text-white">{albumName}</h3>
                    <p className="text-xs text-white/40 truncate mt-0.5">Album Collection</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ❤️ FAVORITES TAB */}
        {activeTab === 'favorites' && (
          <div className="p-6 bg-[#0a0a0a] min-h-full text-left">
            <h1 className="text-3xl font-extrabold text-white mb-6 tracking-tight">Favorites</h1>
            <div className="space-y-3 max-w-xl">
              {favoriteSongs.length > 0 ? (
                favoriteSongs.map((song) => {
                  const songIndex = myMusicLibrary.findIndex(s => s.id === song.id);
                  const isCurrent = songIndex === currentSongIndex;
                  return (
                    <div 
                      key={song.id}
                      onClick={() => handleSelectSong(songIndex)}
                      className={`flex items-center space-x-4 p-3 rounded-xl cursor-pointer transition-colors border ${
                        isCurrent ? 'bg-[#ff2d55]/10 border-[#ff2d55]/30' : 'bg-[#121212]/40 border-white/5'
                      }`}
                    >
                      <img src={song.artwork} alt="" className="w-12 h-12 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-sm font-semibold truncate ${isCurrent ? 'text-[#ff2d55]' : 'text-white'}`}>{song.title}</h3>
                        <p className="text-xs text-white/50 truncate mt-0.5">{song.artist}</p>
                      </div>
                      <span className="text-red-500 pr-2">❤️</span>
                    </div>
                  );
                })
              ) : (
                <p className="text-white/30 text-sm mt-12 pl-2">No favorite songs yet. Tap ❤️ inside the full player sheet!</p>
              )}
            </div>
          </div>
        )}

        {/* 🔍 SEARCH TAB */}
        {activeTab === 'search' && (
          <div className="p-6 bg-[#0a0a0a] min-h-full text-left">
            <h1 className="text-3xl font-extrabold text-white mb-6 tracking-tight">Search</h1>
            <div className="relative mb-8 max-w-xl">
              <span className="absolute inset-y-0 left-4 flex items-center text-white/30 text-lg">🔍</span>
              <input 
                type="text"
                placeholder="Artists, Songs, Lyrics, and More"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 bg-[#1c1c1e] text-white pl-12 pr-4 rounded-xl outline-none text-base focus:bg-[#2c2c2e] transition-colors placeholder-white/30"
              />
            </div>

            <div className="space-y-3 max-w-xl">
              {filteredSongs.length > 0 ? (
                filteredSongs.map((song) => (
                  <div 
                    key={song.id}
                    onClick={() => {
                      const index = myMusicLibrary.findIndex(s => s.id === song.id);
                      if (index !== -1) handleSelectSong(index);
                    }}
                    className="flex items-center space-x-4 p-3 active:bg-white/5 rounded-xl cursor-pointer transition-colors bg-[#121212]/40 border border-white/5"
                  >
                    <img src={song.artwork} alt="" className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-white truncate">{song.title}</h3>
                      <p className="text-xs text-white/50 truncate mt-0.5">{song.artist}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-white/30 text-sm mt-12 pl-2">No results found for "{searchQuery}"</p>
              )}
            </div>
          </div>
        )}

        {/* ── 📝 Copyright Footer ── */}
        <div className="w-full text-center py-6 text-white/20 text-xs tracking-wide border-t border-white/5 mt-12 font-medium">
          Made by Nur Al-Mahbi Sami, 2026
        </div>

      </div>
      
      {/* Mini Player */}
      {player.currentTrack && (
        <div className="fixed bottom-16 left-0 right-0 w-full z-40 bg-[#121212]/95 backdrop-blur-md border-t border-white/10">
          <MiniPlayer 
            currentTrack={player.currentTrack}
            isPlaying={player.isPlaying}
            togglePlayPause={player.togglePlayPause}
            onNext={player.nextTrack} 
            onPress={() => setIsPlayerOpen(true)}
          />
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Full Player Sheet */}
      {isPlayerOpen && player.currentTrack && (
        <FullPlayerSheet 
          currentTrack={player.currentTrack}
          isPlaying={player.isPlaying}
          currentTime={player.currentTime}
          duration={player.duration}
          togglePlayPause={player.togglePlayPause}
          onSeek={player.seek}
          onNext={player.nextTrack}
          onPrev={player.prevTrack}
          onClose={() => setIsPlayerOpen(false)}
          isShuffle={player.isShuffle}
          toggleShuffle={player.toggleShuffle}
          favorites={player.favorites}
          toggleFavorite={player.toggleFavorite}
        />
      )}
    </div>
  );
}