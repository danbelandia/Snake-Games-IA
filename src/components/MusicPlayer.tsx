import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Horizon',
    artist: 'AI Synthwave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/synth1/200/200'
  },
  {
    id: '2',
    title: 'Cyber Pulse',
    artist: 'Techno Core',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/cyber/200/200'
  },
  {
    id: '3',
    title: 'Digital Rain',
    artist: 'Lofi Glitch',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/rain/200/200'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    };

    const handleEnded = () => {
      handleNext();
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="w-full h-[120px] bg-card-dark border-t border-[#222] flex items-center px-10">
      <audio ref={audioRef} src={currentTrack.url} />
      
      {/* Track Info */}
      <div className="w-[240px] flex flex-col justify-center">
        <h3 className="text-white text-sm font-semibold mb-1 truncate tracking-tight uppercase">{currentTrack.title}</h3>
        <p className="text-text-secondary text-xs font-mono uppercase tracking-widest leading-none">
          {currentTrack.artist} // AI_CORE
        </p>
      </div>

      {/* Controls & Progress */}
      <div className="flex-1 flex flex-col items-center gap-4">
        <div className="flex items-center gap-8">
          <button 
            onClick={handlePrev}
            className="text-[#555] hover:text-white transition-colors"
          >
            <SkipBack size={20} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)]"
          >
            {isPlaying ? <Pause size={20} fill="black" /> : <Play size={20} fill="black" className="ml-1" />}
          </button>

          <button 
            onClick={handleNext}
            className="text-[#555] hover:text-white transition-colors"
          >
            <SkipForward size={20} />
          </button>
        </div>

        <div className="w-full max-w-[400px] h-1 bg-[#333] rounded-full relative overflow-hidden">
          <motion.div 
            className="h-full bg-neon-pink shadow-[0_0_10px_#FF00FF]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
      </div>
      
      {/* Volume Section */}
      <div className="w-[240px] flex justify-end items-center gap-3">
        <span className="text-[10px] font-mono text-[#555] tracking-widest">VOL_SYNC</span>
        <div className="w-20 h-1 bg-[#333] relative">
            <div className="absolute inset-y-0 left-0 bg-[#888] w-4/5"></div>
        </div>
        <span className="text-[11px] font-mono text-[#888] w-10 text-right">80%</span>
      </div>
    </div>
  );
}
