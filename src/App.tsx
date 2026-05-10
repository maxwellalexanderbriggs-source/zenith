/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Menu, ArrowRight, Zap, Shield, Globe, ExternalLink, Smile, Sparkles, Anchor, Palmtree, Utensils, Gift } from 'lucide-react';

// --- Types ---
type Stage = 'INTRO' | 'SAAS' | 'CARD' | 'FINALE';

export default function App() {
  const [stage, setStage] = useState<Stage>('INTRO');
  const [cardTextIndex, setCardTextIndex] = useState(0);

  const cardMessages = [
    { text: "Got you!", style: "font-handwriting", icon: <Smile className="text-rose-300" size={48} /> },
    { text: "Happy Mother's Day!", style: "font-serif", icon: <Gift className="text-rose-300" size={48} /> },
    { text: "I love you, Mom.", style: "font-serif", icon: <Heart className="text-rose-300" size={48} fill="currentColor" /> },
    { text: "I hope you have the greatest day ever.", style: "font-serif", icon: <Sparkles className="text-rose-300" size={48} /> },
    { text: "In Croatia, I will have to treat you to a dinner at that one spot in Opuzen.", style: "font-serif", icon: <Utensils className="text-rose-300" size={48} /> },
  ];

  // Stage Transitions
  useEffect(() => {
    if (stage === 'INTRO') {
      const timer = setTimeout(() => setStage('SAAS'), 3500);
      return () => clearTimeout(timer);
    }

    if (stage === 'CARD') {
      const isLastSlide = cardTextIndex === cardMessages.length - 1;
      const delay = isLastSlide ? 5000 : 3000;

      const timer = setTimeout(() => {
        if (isLastSlide) {
          setStage('FINALE');
        } else {
          setCardTextIndex((prev) => prev + 1);
        }
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [stage, cardTextIndex, cardMessages.length]);

  const handlePurchaseClick = () => {
    setStage('CARD');
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black selection:bg-rose-200">
      <AnimatePresence mode="wait">
        {stage === 'INTRO' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ times: [0, 0.3, 0.7, 1], duration: 3 }}
            className="flex h-full w-full items-center justify-center bg-black"
          >
            {/* Generic Geometric Corporate Logo */}
            <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 5L95 27.5V72.5L50 95L5 72.5V27.5L50 5Z" stroke="white" strokeWidth="2" />
              <path d="M50 25L75 37.5V62.5L50 75L25 62.5V37.5L50 25Z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1" />
              <circle cx="50" cy="50" r="10" fill="white" />
            </svg>
          </motion.div>
        )}

        {stage === 'SAAS' && (
          <motion.div
            key="saas"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full bg-white text-zinc-900"
          >
            {/* Navigation Bar */}
            <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
              <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
                <div className="w-8 h-8 bg-zinc-900 rounded flex items-center justify-center">
                  <Zap size={18} className="text-white" />
                </div>
                ZENITH AI
              </div>
              <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-500">
                <a href="#" className="hover:text-zinc-900 transition-colors">Product</a>
                <a href="#" className="hover:text-zinc-900 transition-colors">Features</a>
                <a href="#" className="hover:text-zinc-900 transition-colors">Pricing</a>
                <button className="bg-zinc-900 text-white px-5 py-2 rounded-full hover:bg-zinc-800 transition-all">
                  Get Started
                </button>
              </div>
              <Menu className="md:hidden" />
            </nav>

            {/* Hero Section */}
            <main className="max-w-7xl mx-auto px-8 py-24 flex flex-col items-center text-center">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-zinc-100 px-3 py-1 rounded-full text-xs font-semibold mb-8"
              >
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                NEW: V2 ENGINE NOW LIVE
              </motion.div>
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl"
              >
                Streamline Your Workflow with Zenith AI.
              </motion.h1>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-zinc-500 max-w-2xl mb-12"
              >
                The only end-to-end solution for enterprise-grade productivity. Scale faster, automate smarter, and conquer complexity.
              </motion.p>
              
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
              >
                <button
                  id="purchase-btn"
                  onClick={handlePurchaseClick}
                  className="group relative inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] active:scale-95"
                >
                  Click me to purchase!
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="mt-4 text-sm text-zinc-400">Trusted by over 10,000+ top-tier companies worldwide.</p>
              </motion.div>

              {/* Feature Grid Mock */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full">
                {[
                  { icon: <Shield size={24} />, title: "Secured", desc: "Bank-grade encryption for all your enterprise data." },
                  { icon: <Globe size={24} />, title: "Global", desc: "Deploy models across 30+ regions instantly." },
                  { icon: <Zap size={24} />, title: "Real-time", desc: "Sub-millisecond latency for critical workloads." }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 + idx * 0.1 }}
                    className="p-8 border border-zinc-100 rounded-2xl text-left bg-zinc-50/50"
                  >
                    <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center mb-4 text-indigo-600 border border-zinc-100">
                      {item.icon}
                    </div>
                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-zinc-500 text-sm">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </main>
          </motion.div>
        )}

        {/* Card Stage with smooth fade sequence */}
        {stage === 'CARD' && (
          <motion.div
            key="card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative flex h-full w-full items-center justify-center bg-[#013220] overflow-hidden"
          >
            {/* Subtle Texture Overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')] z-30" />
            <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,rgba(0,0,0,0.5)_100%)]" />

            {/* Content Area */}
            <div className="relative z-20 max-w-4xl px-12 text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={cardTextIndex}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="flex flex-col items-center gap-6"
                >
                  {/* Icon section */}
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.2 }}
                  >
                    {cardMessages[cardTextIndex].icon}
                  </motion.div>

                  {/* Styled Messages based on index */}
                  {cardTextIndex === 0 ? (
                    <p className="text-3xl italic mb-4 opacity-90 font-serif text-rose-100">Got you!</p>
                  ) : cardTextIndex === 1 ? (
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-4 leading-tight font-serif text-white">
                      Happy Mother's Day!
                    </h1>
                  ) : (
                    <h2 className={`text-3xl md:text-5xl font-light mb-4 italic opacity-90 font-serif text-rose-50`}>
                      {cardMessages[cardTextIndex].text}
                    </h2>
                  )}
                  
                  {/* Image/Graphic Section */}
                  {cardTextIndex === cardMessages.length - 1 ? (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.4, duration: 1 }}
                      className="relative w-[500px] max-w-full h-64 rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl mt-8"
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-[#013220] to-transparent z-10" />
                      <div className="w-full h-full bg-[#2a4d3e] flex items-center justify-center">
                        <CoastalIllustration />
                      </div>
                      <div className="absolute bottom-6 left-8 z-20">
                        <p className="text-xs tracking-[0.3em] uppercase font-sans font-bold text-emerald-200 drop-shadow-md">
                          Adriatic Coast • Opuzen
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 1 }}
                      className="w-1 h-24 bg-gradient-to-b from-transparent via-emerald-400/30 to-transparent"
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {stage === 'FINALE' && (
          <motion.div
            key="finale"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex h-full w-full flex-col items-center justify-center bg-[#013220]"
          >
             <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')] z-10" />
             
            <motion.div
              animate={{ 
                scale: [1, 1.15, 1],
                filter: ["drop-shadow(0 0 10px rgba(244,63,94,0.4))", "drop-shadow(0 0 40px rgba(244,63,94,0.8))", "drop-shadow(0 0 10px rgba(244,63,94,0.4))"]
              }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="z-20"
            >
              <Heart size={160} fill="#f43f5e" className="text-rose-500" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.8, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-12 flex flex-col items-center gap-2 z-20"
            >
              <p className="text-sm tracking-[0.4em] uppercase font-sans text-rose-100">
                I love you, Mom.
              </p>
              <p className="text-xl font-handwriting text-rose-200 mt-2">
                from Max
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Helper Components ---

function CoastalIllustration() {
  return (
    <svg viewBox="0 0 400 200" className="w-full h-full">
      <path d="M0,150 L100,120 L200,140 L300,110 L400,150 L400,200 L0,200 Z" fill="#1a3a2a" />
      <rect x="80" y="100" width="20" height="30" fill="#fef3c7" opacity="0.6" />
      <rect x="110" y="90" width="15" height="40" fill="#fef3c7" opacity="0.4" />
      <path d="M0,160 Q100,140 200,160 T400,160" stroke="#60a5fa" strokeWidth="2" fill="none" opacity="0.5" />
      <circle cx="320" cy="50" r="20" fill="#fde68a" opacity="0.2" />
    </svg>
  );
}

function FloralIllustration({ className }: { className?: string }) {
  return (
    <motion.div
      className={className}
      animate={{
        opacity: [0.4, 0.9, 0.4],
        scale: [0.95, 1.05, 0.95],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg width="300" height="300" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 50 C 60 20, 80 20, 90 50 C 80 80, 60 80, 50 50" fill="#2d5a27" opacity="0.6" />
        <path d="M50 50 C 20 60, 20 80, 50 90 C 80 80, 80 60, 50 50" fill="#3e7a37" opacity="0.6" />
        <path d="M50 50 C 40 80, 20 80, 10 50 C 20 20, 40 20, 50 50" fill="#2d5a27" opacity="0.6" />
        <path d="M50 50 C 80 40, 80 20, 50 10 C 20 20, 20 40, 50 50" fill="#3e7a37" opacity="0.6" />
        <circle cx="50" cy="50" r="8" fill="#e11d48" opacity="0.8" />
        <circle cx="50" cy="50" r="4" fill="#fecdd3" />
      </svg>
    </motion.div>
  );
}

