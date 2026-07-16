'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const brandGold = "lab(34% 65.12 59.84)";

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black selection:bg-amber-500 selection:text-black">
      
      {/* 1. FULL-SCREEN BACKGROUND IMAGE (No Fade, 100% Opacity) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/lady-justice.jpg"
          alt="Lady Justice Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-100"
        />
      </div>

      {/* 2. FOREGROUND CONTENT */}
      <div className="relative z-20 text-center px-4 flex flex-col items-center justify-between min-h-[75vh] w-full max-w-3xl py-12">
        
        {/* Top Tagline (Reduced by 20%) */}
        <div className="text-white text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
          The Future of Digital Law
        </div>

        {/* Central Bold Brand Typography (Reduced by 20%) */}
        <div className="my-auto flex flex-col items-center">
          {/* Shadow/glow completely removed from the J letter */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black tracking-[0.15em] text-white select-none filter drop-shadow-[0_10px_10px_rgba(0,0,0,0.95)]">
            U<span style={{ color: brandGold }}>J</span>I
          </h1>
          
          <div className="mt-3 text-lg sm:text-xl md:text-2xl font-extrabold tracking-wide uppercase filter drop-shadow-[0_4px_4px_rgba(0,0,0,0.95)]">
            <span className="text-white">Unified</span>{' '}
            <span style={{ color: brandGold }}>Justice</span>{' '}
            <span className="text-white">Interface</span>
          </div>

          <p className="mt-5 text-xs sm:text-sm md:text-base text-slate-200 tracking-[0.05em] max-w-md mx-auto font-medium bg-black/60 backdrop-blur-md py-2 px-5 rounded-xl border border-white/10 shadow-lg">
            An all in one platform for all the judicial processes.
          </p>

          {/* NAVIGATE TO PAGE 2 BUTTON (Scaled down in size and padding) */}
          <div className="mt-6">
            <Link href="/details">
              <button 
                className="group flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-black hover:bg-slate-100 transition-all duration-200 shadow-2xl"
              >
                Explore Platform Features
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Link>
          </div>
        </div>

        {/* Spacer to keep alignment identical */}
        <div className="h-6" />

      </div>

    </main>
  );
}