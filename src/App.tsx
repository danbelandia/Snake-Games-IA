import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github, Music, Gamepad2 } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans">
      
      {/* Header */}
      <header className="h-20 flex items-center justify-between px-10 border-b border-[#222] bg-gradient-to-r from-[#050505] to-[#111] z-20">
        <div className="font-mono font-black text-2xl tracking-[2px] text-neon-green [text-shadow:0_0_10px_rgba(57,255,20,0.4)]">
          SNAKE_SYNC // 01
        </div>
        <div className="text-[10px] uppercase tracking-widest text-[#888888] border border-[#333] px-3 py-1 rounded">
          System Live: High Fidelity Audio
        </div>
      </header>

      {/* Main Grid Body */}
      <main className="flex-1 grid grid-cols-[280px_1fr_280px] bg-[#222] gap-px overflow-hidden">
        
        {/* Left Sidebar: Playlist */}
        <aside className="bg-[#050505] p-8 flex flex-col overflow-y-auto">
          <h2 className="text-[11px] uppercase tracking-[2px] text-[#888888] mb-6 font-mono">Playlist / AI Core</h2>
          <div className="space-y-6">
            <div className="group cursor-pointer">
              <span className="block text-sm font-medium mb-1 text-neon-pink drop-shadow-[0_0_5px_#FF00FF]">Electric Viper</span>
              <span className="text-[11px] font-mono text-[#888888] uppercase tracking-tighter">03:42 • Neural Beats</span>
            </div>
            <div className="group cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
              <span className="block text-sm font-medium mb-1">Slither Synth</span>
              <span className="text-[11px] font-mono text-[#888888] uppercase tracking-tighter">04:15 • AI Generator</span>
            </div>
            <div className="group cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
              <span className="block text-sm font-medium mb-1 text-white">Neon Pulse</span>
              <span className="text-[11px] font-mono text-[#888888] uppercase tracking-tighter">02:58 • Bitstream Collective</span>
            </div>
          </div>
        </aside>

        {/* Center: Game Viewport */}
        <section className="bg-[#080808] relative group flex items-center justify-center overflow-hidden">
          <div className="grid-bg absolute inset-0 pointer-events-none" />
          <div className="relative z-10 p-4 border border-[#111] bg-black shadow-2xl">
            <SnakeGame />
          </div>
          
          {/* Animated decorative line */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-green/30 to-transparent animate-pulse" />
        </section>

        {/* Right Sidebar: Stats */}
        <aside className="bg-[#050505] p-8 flex flex-col gap-10">
          <div>
            <h2 className="text-[11px] uppercase tracking-[2px] text-[#888888] mb-4 font-mono">Neural Interface</h2>
            <div className="space-y-1">
              <div className="text-xs text-[#444] font-mono">SYNC STATUS: <span className="text-neon-green">LOCKED</span></div>
              <div className="text-xs text-[#444] font-mono">BUF_SIZE: 512MS</div>
              <div className="text-xs text-[#444] font-mono">DSP_MODE: DIRECT</div>
            </div>
          </div>

          <div className="p-4 border border-[#1a1a1a] rounded flex items-center gap-4 bg-[#080808]">
            <div className="w-1.5 h-1.5 bg-neon-green rounded-full animate-ping" />
            <span className="text-[10px] uppercase tracking-widest text-[#888888]">Active Connection</span>
          </div>

          <div className="mt-auto space-y-4">
             <div className="h-[1px] w-full bg-[#1a1a1a]" />
             <div className="flex justify-between items-center text-[10px] font-mono text-[#444]">
                <span>REV_01</span>
                <span>DS_SYNC</span>
             </div>
          </div>
        </aside>

      </main>

      {/* Footer Player */}
      <footer className="z-20">
        <MusicPlayer />
      </footer>
    </div>
  );
}

