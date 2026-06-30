import React from 'react';

interface BottomNavProps {
  activeTab: 'home' | 'search' | 'albums' | 'favorites';
  setActiveTab: (tab: 'home' | 'search' | 'albums' | 'favorites') => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-[#121212]/90 backdrop-blur-md border-t border-white/5 flex justify-around items-center z-50 px-2">
      
      {/* Home Tab */}
      <button 
        onClick={() => setActiveTab('home')}
        className={`flex flex-col items-center space-y-0.5 transition-colors ${activeTab === 'home' ? 'text-[#ff2d55]' : 'text-white/40'}`}
      >
        <span className="text-xl">🏠</span>
        <span className="text-[10px] font-medium">Home</span>
      </button>

      {/* Albums Tab */}
      <button 
        onClick={() => setActiveTab('albums')}
        className={`flex flex-col items-center space-y-0.5 transition-colors ${activeTab === 'albums' ? 'text-[#ff2d55]' : 'text-white/40'}`}
      >
        <span className="text-xl">💽</span>
        <span className="text-[10px] font-medium">Albums</span>
      </button>

      {/* Favorites Tab */}
      <button 
        onClick={() => setActiveTab('favorites')}
        className={`flex flex-col items-center space-y-0.5 transition-colors ${activeTab === 'favorites' ? 'text-[#ff2d55]' : 'text-white/40'}`}
      >
        <span className="text-xl">❤️</span>
        <span className="text-[10px] font-medium">Favorites</span>
      </button>

      {/* Search Tab */}
      <button 
        onClick={() => setActiveTab('search')}
        className={`flex flex-col items-center space-y-0.5 transition-colors ${activeTab === 'search' ? 'text-[#ff2d55]' : 'text-white/40'}`}
      >
        <span className="text-xl">🔍</span>
        <span className="text-[10px] font-medium">Search</span>
      </button>

    </div>
  );
};

export default BottomNav;