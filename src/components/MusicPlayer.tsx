import { useState, useRef, useEffect, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music2, Disc } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
  accent: string;
}

const PLAYLIST: Track[] = [
  {
    id: 1,
    title: "Neural Resonance",
    artist: "SynthAI_Gen.01",
    url: "https://actions.google.com/sounds/v1/science_fiction/starlit_skies.ogg",
    cover: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400&h=400&fit=crop",
    accent: "#00f3ff"
  },
  {
    id: 2,
    title: "Digital Dreamscape",
    artist: "NeuralCore_v2",
    url: "https://actions.google.com/sounds/v1/science_fiction/dark_matter.ogg",
    cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
    accent: "#ff007a"
  },
  {
    id: 3,
    title: "Shattered Silicon",
    artist: "CyberVoid.ai",
    url: "https://actions.google.com/sounds/v1/science_fiction/robot_search_long.ogg",
    cover: "https://images.unsplash.com/photo-1633533452148-a9657d2c9da5?w=400&h=400&fit=crop",
    accent: "#9d00ff"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = PLAYLIST[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play();
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipTrack = (direction: 'next' | 'prev') => {
    setIsPlaying(false);
    if (direction === 'next') {
      setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    } else {
      setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    }
    setTimeout(() => setIsPlaying(true), 100);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setProgress((current / total) * 100);
      setDuration(total);
    }
  };

  const handleProgressChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = (newProgress / 100) * duration;
      setProgress(newProgress);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full bg-dark-card rounded-xl p-5 border border-neon-green/20 flex flex-col gap-5 relative overflow-hidden group h-full">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => skipTrack('next')}
      />

      <div className="flex justify-between items-center z-10">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Audio_Stream</h2>
        <div className="flex gap-1">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ opacity: isPlaying ? [1, 0.3, 1] : 0.3 }}
              transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
              className="w-1 h-1 rounded-full bg-neon-green"
            />
          ))}
        </div>
      </div>

      <div className="flex gap-4 items-center z-10">
        <div className="relative w-20 h-20 shrink-0">
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="w-full h-full rounded-full border-2 border-neon-green/30 overflow-hidden relative"
          >
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale opacity-60"
            />
          </motion.div>
          <div className="absolute inset-0 bg-neon-green/5 rounded-full pointer-events-none" />
        </div>

        <div className="flex-1 min-w-0 space-y-1">
          <motion.h3 
            key={currentTrack.title}
            className="text-sm font-bold text-neon-cyan text-glow-cyan truncate uppercase italic"
          >
            {currentTrack.title}
          </motion.h3>
          <p className="text-[10px] opacity-40 truncate">
            {currentTrack.artist}
          </p>
        </div>
      </div>

      <div className="space-y-4 z-10">
        <div className="space-y-1">
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={progress}
            onChange={handleProgressChange}
            className="w-full h-0.5 bg-neon-green/10 rounded-full appearance-none cursor-pointer accent-neon-green"
          />
          <div className="flex justify-between text-[8px] opacity-40 font-bold">
            <span>{formatTime(audioRef.current?.currentTime || 0)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button onClick={() => skipTrack('prev')} className="p-1 hover:text-white transition-colors opacity-60 hover:opacity-100">
              <SkipBack size={16} />
            </button>
            <button
              onClick={togglePlay}
              className="w-10 h-10 rounded-lg bg-neon-green text-black flex items-center justify-center hover:bg-neon-cyan transition-colors"
            >
              {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
            </button>
            <button onClick={() => skipTrack('next')} className="p-1 hover:text-white transition-colors opacity-60 hover:opacity-100">
              <SkipForward size={16} />
            </button>
          </div>
          
          <div className="flex-1 flex flex-col gap-1">
             <div className="flex justify-between text-[8px] opacity-40 px-1">
               <span>Gain</span>
               <span>85%</span>
             </div>
             <div className="h-1 bg-neon-green/5 rounded-full overflow-hidden">
               <div className="h-full bg-neon-green/40" style={{ width: '85%' }} />
             </div>
          </div>
        </div>
      </div>

      <div className="flex items-end justify-between gap-1 h-8 opacity-20 pointer-events-none mt-auto">
        {[...Array(24)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ height: isPlaying ? [10, 30, 5, 20, 10] : 4 }}
            transition={{ duration: 0.4 + Math.random() * 0.4, repeat: Infinity, delay: i * 0.02 }}
            className="flex-1 bg-neon-green"
          />
        ))}
      </div>
    </div>
  );
}
