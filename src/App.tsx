import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Activity, Radio, Cpu } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-neon-green p-4 md:p-8 flex flex-col items-center justify-center font-mono overflow-x-hidden selection:bg-neon-green/20">
      {/* Container with a fixed aspect ratio or max-width for bento feel */}
      <div className="w-full max-w-[1200px] h-full flex flex-col gap-6">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-end border-b border-neon-green/30 pb-6 gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tighter text-neon-green text-glow-green italic">NEON_SNAKE.SYS</h1>
            <p className="text-[10px] uppercase tracking-[0.3em] opacity-50 mt-1">Hybrid Entertainment Interface v4.0.2 // LATEST_STABLE</p>
          </div>
          
          <div className="flex gap-12 text-right">
            <div className="flex flex-col">
              <span className="text-[10px] opacity-40 uppercase tracking-widest">Network_Latency</span>
              <span className="text-xl font-bold text-neon-cyan text-glow-cyan">14.2ms</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] opacity-40 uppercase tracking-widest">Uplink_Node</span>
              <span className="text-xl font-bold">SY_249</span>
            </div>
          </div>
        </header>

        {/* Main Bento Grid */}
        <main className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4 flex-1 h-[800px] md:h-auto">
          
          {/* Audio Playlist Sidebar */}
          <section className="md:col-span-3 md:row-span-4 bg-dark-card border border-neon-green/20 rounded-xl p-4 flex flex-col gap-4 overflow-hidden relative group">
            <div className="grid-background absolute inset-0 opacity-10 pointer-events-none" />
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] border-b border-neon-green/10 pb-2 z-10 flex items-center justify-between">
              Directory_Index
              <Activity size={10} className="text-neon-cyan animate-pulse" />
            </h2>
            
            <div className="space-y-2 z-10">
              {['CYBER_SOUL.MP3', 'VOLTAGE_DROP.WAV', 'NEON_RAIN.FLAC'].map((track, i) => (
                <div key={track} className={`p-3 rounded-lg border flex flex-col transition-all cursor-pointer ${i === 0 ? 'bg-neon-green/10 border-neon-green/40' : 'bg-white/5 border-transparent hover:bg-white/10'}`}>
                  <span className={`text-[11px] font-bold ${i === 0 ? 'text-neon-cyan' : 'opacity-70'}`}>0{i+1}. {track}</span>
                  <span className="text-[9px] opacity-30 italic">AI_GEN_MODULE_{i+1}</span>
                </div>
              ))}
            </div>

            <div className="mt-auto z-10">
              <div className="p-3 border border-neon-green/20 rounded-lg flex items-center justify-center gap-2 bg-black/40">
                 <Radio size={14} className="text-neon-pink" />
                 <span className="text-[10px] opacity-60">BUFFERING_READY...</span>
              </div>
            </div>
          </section>

          {/* Game Window - The Centerpiece */}
          <section className="md:col-span-6 md:row-span-6 overflow-hidden relative">
            <SnakeGame />
          </section>

          {/* Music Visualizer / Status */}
          <section className="md:col-span-3 md:row-span-3 bg-dark-card border border-neon-green/20 rounded-xl p-4 flex flex-col justify-between overflow-hidden relative">
             <div className="grid-background absolute inset-0 opacity-5 pointer-events-none" />
             <div className="flex justify-between items-start z-10">
               <span className="text-[9px] uppercase tracking-widest opacity-40">Spectrum_Analyzer</span>
               <span className="text-[10px] font-bold text-neon-cyan">44.1 KHZ</span>
             </div>
             <div className="flex items-end gap-1 h-32 z-10">
                {[20, 45, 78, 92, 65, 40, 25, 30, 55, 80, 45, 15].map((h, i) => (
                  <motion.div 
                    key={i}
                    animate={{ height: [`${h}%`, `${Math.min(100, h+20)}%`, `${h}%`] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                    className={`flex-1 ${i === 3 ? 'bg-neon-cyan' : 'bg-neon-green'}`} 
                    style={{ opacity: 0.1 + (i/12) }}
                  />
                ))}
             </div>
          </section>

          {/* Unified Controller (Music Player) */}
          <section className="md:col-span-3 md:row-span-3 p-0">
             <MusicPlayer />
          </section>

        </main>

        {/* Footer Info Bar */}
        <footer className="flex flex-col md:flex-row justify-between items-center text-[9px] opacity-40 px-2 gap-4 border-t border-white/5 pt-6 tracking-[0.2em]">
          <div className="flex gap-6">
            <span>[WASD] MOVE_UNIT</span>
            <span>[SPACE] TOGGLE_SYNC</span>
            <span>[ESC] DISCONNECT</span>
          </div>
          <div className="flex gap-6">
            <span>CORE_OS: v4.0.2</span>
            <span>&copy; 2026 NEON_SYNTH_CORE</span>
          </div>
        </footer>
      </div>

      {/* CRT Scanline Effect Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_2px,3px_100%] opacity-30" />
    </div>
  );
}
