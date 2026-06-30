import { useState, useRef, useEffect } from "react";
import { myMusicLibrary, Song } from "../data/musicLibrary"; 

export const useAudioPlayer = () => {
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem("samify_favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<Song>(myMusicLibrary[0]);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  if (!audioRef.current) {
    audioRef.current = new Audio(currentTrack.audioSrc);
  }

  useEffect(() => {
    localStorage.setItem("samify_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = currentTrack.audioSrc;
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(err => console.log("Playback error:", err));
      }
    }
  }, [currentTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTime = () => setCurrentTime(audio.currentTime);
    const handleDuration = () => setDuration(audio.duration || 0);
    const handleEnded = () => handleNext();

    audio.addEventListener("timeupdate", handleTime);
    audio.addEventListener("loadedmetadata", handleDuration);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTime);
      audio.removeEventListener("loadedmetadata", handleDuration);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [currentTrack, isShuffle]);

  const togglePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(err => console.log(err));
    }
  };

  const handleNext = () => {
    if (isShuffle) {
      const availableSongs = myMusicLibrary.filter(s => s.id !== currentTrack.id);
      const targetPool = availableSongs.length > 0 ? availableSongs : myMusicLibrary;
      const randomIndex = Math.floor(Math.random() * targetPool.length);
      setCurrentTrack(targetPool[randomIndex]);
    } else {
      const currentIndex = myMusicLibrary.findIndex(s => s.id === currentTrack.id);
      const nextIndex = (currentIndex + 1) % myMusicLibrary.length;
      setCurrentTrack(myMusicLibrary[nextIndex]);
    }
    setIsPlaying(true);
  };

  const handlePrev = () => {
    const currentIndex = myMusicLibrary.findIndex(s => s.id === currentTrack.id);
    const prevIndex = currentIndex === 0 ? myMusicLibrary.length - 1 : currentIndex - 1;
    setCurrentTrack(myMusicLibrary[prevIndex]);
    setIsPlaying(true);
  };

  const seek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const toggleShuffle = () => setIsShuffle(prev => !prev);

  const toggleFavorite = (songId: number) => {
    setFavorites(prev => 
      prev.includes(songId) ? prev.filter(id => id !== songId) : [...prev, songId]
    );
  };

  return { 
    isPlaying, currentTrack, currentTime, duration, isShuffle, favorites,
    togglePlayPause, seek, nextTrack: handleNext, prevTrack: handlePrev,
    toggleShuffle, toggleFavorite, setCurrentTrack: (song: Song) => { setCurrentTrack(song); setIsPlaying(true); }
  };
};