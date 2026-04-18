/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mic, 
  Sparkles, 
  History, 
  Compass, 
  Image as ImageIcon, 
  ArrowRight,
  Menu,
  Bell,
  Search,
  Zap,
  Video,
  Maximize2,
  RefreshCw,
  Settings,
  Layers
} from "lucide-react";

// Mock data for trending images
const TRENDING_IMAGES = [
  { id: 1, title: "Cyberpunk Oasis", url: "https://picsum.photos/seed/cyber/800/1200", prompt: "A neon-lit cyberpunk city in a lush desert oasis, volumetric lighting, 8k" },
  { id: 2, title: "Astral Forest", url: "https://picsum.photos/seed/astral/800/1000", prompt: "Ethereal forest with glowing flora under a nebula sky, dreamlike, sharp focus" },
  { id: 3, title: "Biomechanical Being", url: "https://picsum.photos/seed/bio/800/900", prompt: "H.R. Giger inspired biomechanical humanoid, intricate metallic details, cinematic" },
  { id: 4, title: "Solarpunk Station", url: "https://picsum.photos/seed/solar/800/1100", prompt: "White marble space station filled with gardens, soft golden hour light, futuristic" },
  { id: 5, title: "Liquid Chronos", url: "https://picsum.photos/seed/time/800/800", prompt: "Melting clock in a sea of liquid silver, philosophical surrealism, ultra-realistic" },
  { id: 6, title: "Neon Samurai", url: "https://picsum.photos/seed/samurai/800/1300", prompt: "Cybernetic samurai standing in rainy Tokyo streets, blue neon reflections" },
];

function SoundWaves() {
  return (
    <div className="flex items-center justify-center gap-1 h-12">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ height: 8 }}
          animate={{ height: [8, 24, 12, 32, 8] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut",
          }}
          className="w-1 bg-neon-blue rounded-full neon-glow"
        />
      ))}
    </div>
  );
}

export default function App() {
  const [isRecording, setIsRecording] = useState(true);
  const [searchPrompt, setSearchPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  // Auto-typing simulation for recording effect
  useEffect(() => {
    if (isRecording) {
      const text = "A futuristic city in the clouds...";
      let i = 0;
      const interval = setInterval(() => {
        setSearchPrompt(text.substring(0, i));
        i++;
        if (i > text.length) i = 0;
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isRecording]);

  const handleRegenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Phone Case Simulator */}
      <div className="phone-container w-[360px] h-[720px] rounded-[40px] border-[8px] border-[#2A2A2A] relative flex flex-col overflow-hidden">
        
        {/* Status Bar */}
        <div className="h-[30px] px-6 flex justify-between items-end text-[12px] font-semibold opacity-60">
          <span>9:41</span>
          <div className="flex gap-1.5">
            <span>5G</span>
            <span>100%</span>
          </div>
        </div>

        {/* App Header */}
        <header className="pt-5 pb-6 text-center">
          <div className="w-8 h-8 border-2 border-accent rounded-lg mx-auto flex items-center justify-center rotate-45">
            <div className="w-3 h-3 bg-accent rounded-sm shadow-[0_0_10px_rgba(0,209,255,0.5)]" />
          </div>
          <h1 className="text-[16px] font-light mt-3 tracking-[3px] text-white">
            NEURAL VISIONS
          </h1>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto scrollbar-hide px-6">
          
          {/* Search Section */}
          <section className="flex flex-col items-center">
            <div className="w-full h-14 bg-surface border border-border rounded-[28px] flex items-center px-5 mb-6 search-inner-glow transition-all focus-within:border-accent/40 shadow-sm">
              <span className={`text-[13px] flex-1 truncate ${searchPrompt ? "text-white" : "text-text-dim"}`}>
                {searchPrompt || "Ask AI to generate anything..."}
              </span>
              <Search className="w-4 h-4 text-text-dim" />
            </div>

            <div className="relative flex items-center justify-center w-24 h-24 mb-2">
              <AnimatePresence>
                {isRecording && (
                  <>
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1.1, opacity: 0.3 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                      className="absolute inset-0 border border-accent rounded-full" 
                    />
                    <motion.div 
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1.4, opacity: 0.1 }}
                      exit={{ scale: 0.7, opacity: 0 }}
                      transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }}
                      className="absolute inset-0 border border-accent rounded-full" 
                    />
                  </>
                )}
              </AnimatePresence>
              <button 
                onClick={() => setIsRecording(!isRecording)}
                className="w-16 h-16 bg-accent rounded-full flex items-center justify-center z-10 neon-glow active:scale-90 transition-transform shadow-[0_0_30px_rgba(0,209,255,0.2)]"
              >
                {isGenerating ? (
                  <RefreshCw className="w-7 h-7 text-black animate-spin" />
                ) : (
                  <Mic className="w-7 h-7 text-black" />
                )}
              </button>
            </div>
            
            <div className="flex flex-col items-center gap-1 mt-2">
              <p className="text-[11px] text-accent font-medium tracking-[1.5px] uppercase">
                {isRecording ? "Listening..." : "Neural Ready"}
              </p>
              {!isRecording && (
                <button 
                  onClick={handleRegenerate}
                  className="flex items-center gap-1.5 text-[10px] text-text-dim hover:text-accent transition-colors"
                >
                  <RefreshCw className="w-3 h-3" />
                  Regenerate
                </button>
              )}
            </div>
          </section>

          {/* Feature Tabs / Action Chips */}
          <section className="mt-8">
            <span className="text-[10px] uppercase tracking-[1px] text-text-dim/50 mb-3 block">Quick Actions</span>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {[
                { label: "Upscale", icon: Maximize2 },
                { label: "Video", icon: Video },
                { label: "Refine", icon: Layers },
                { label: "Styles", icon: Compass },
                { label: "History", icon: History },
              ].map((item) => (
                <button 
                  key={item.label} 
                  className="flex-shrink-0 flex items-center gap-2 px-4 py-2.5 bg-surface border border-border rounded-xl text-[11px] text-text-dim hover:text-white hover:border-accent/40 hover:bg-white/5 transition-all"
                >
                  <item.icon className="w-3.5 h-3.5 text-accent" />
                  {item.label}
                </button>
              ))}
            </div>
          </section>

          {/* Trending Section */}
          <section className="mt-8 mb-24">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[11px] uppercase tracking-[2px] text-white/80 font-medium">
                Recent Masterpieces
              </span>
              <button className="text-[10px] text-accent flex items-center gap-1 opacity-70 hover:opacity-100 transition-opacity">
                VIEW ALL <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {TRENDING_IMAGES.map((img, i) => (
                <motion.div 
                  key={img.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="aspect-square rounded-2xl bg-[#151515] overflow-hidden relative border border-border group"
                >
                  <img 
                    src={img.url} 
                    alt={img.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  />
                  
                  {/* Image Level Quick Tools */}
                  <div className="absolute inset-x-0 top-0 p-2 flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-all translate-y-[-10px] group-hover:translate-y-0">
                    <button className="w-8 h-8 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-black/90 hover:border-accent/50 transition-colors" title="Convert to Video">
                      <Video className="w-3.5 h-3.5 text-accent" />
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-black/90 hover:border-accent/50 transition-colors" title="Upscale">
                      <Maximize2 className="w-3.5 h-3.5 text-accent" />
                    </button>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 via-black/40 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-1 mb-1">
                      <Sparkles className="w-2.5 h-2.5 text-accent" />
                      <span className="text-[9px] text-accent/80 font-mono tracking-tighter">AI GEN</span>
                    </div>
                    <span className="text-[11px] font-medium text-white block truncate">
                      {img.title}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </main>

        {/* Nav Bar */}
        <nav className="absolute bottom-0 w-full h-[75px] glass border-t border-border flex justify-around items-center pb-3 z-30 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
          {[
            { label: "Create", icon: Zap, active: true },
            { label: "Explore", icon: Compass, active: false },
            { label: "Assets", icon: ImageIcon, active: false },
            { label: "Account", icon: Settings, active: false },
          ].map((item) => (
            <button key={item.label} className="flex flex-col items-center gap-1.5 group px-2 relative">
              {item.active && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rounded-full shadow-[0_0_8px_#00D1FF]"
                />
              )}
              <item.icon className={`w-5 h-5 transition-all ${
                item.active 
                  ? "text-accent" 
                  : "text-text-dim group-hover:text-white"
              }`} />
              <span className={`text-[9px] font-medium tracking-tight uppercase transition-colors ${
                item.active ? "text-accent" : "text-text-dim group-hover:text-white/60"
              }`}>
                {item.label}
              </span>
            </button>
          ))}
        </nav>

      </div>
    </div>
  );
}
