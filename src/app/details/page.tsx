'use client';

import React from 'react';
import Link from 'next/link';
import { User, Scale, Award, ArrowLeft } from 'lucide-react';

export default function Details() {
  const brandGold = "lab(34% 65.12 59.84)";

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-between overflow-x-hidden bg-zinc-950 text-white selection:bg-amber-500 selection:text-black font-sans pb-16">
      
      {/* 1. HEADER BLOCK WITH BACK BUTTON (Reduced layout sizes) */}
      <div className="relative z-10 w-full max-w-7xl px-6 pt-12 flex flex-col items-start gap-5">
        <Link href="/">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-slate-300 transition hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </button>
        </Link>

        <div className="w-full text-center mt-3">
          <div className="inline-block text-lg sm:text-xl md:text-2xl font-extrabold tracking-wide uppercase">
            <span className="text-white">Unified</span>{' '}
            <span style={{ color: brandGold }}>Justice</span>{' '}
            <span className="text-white">Interface</span>
          </div>
          <p className="text-[10px] sm:text-xs text-slate-400 font-semibold tracking-wider uppercase mt-1">Platform Architecture & Workspaces</p>
        </div>
      </div>

      {/* 2. THREE-COLUMN USER ROLES SYSTEM (Scaled down body & head text sizes) */}
      <div className="relative z-10 w-full max-w-7xl px-6 mt-10 grid md:grid-cols-3 gap-6 items-stretch">
        
        {/* CITIZENS COLUMN */}
        <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-5 flex flex-col shadow-2xl transition duration-200 hover:border-white/20">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-4">
            <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-white">
              <User className="h-4 w-4" />
            </div>
            <h2 className="text-lg font-bold tracking-wide uppercase">For Citizens</h2>
          </div>
          <ul className="space-y-3 flex-1">
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Online case filing</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Case tracking</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Digital evidence uploading</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Similar cases history analysis for prediction of the outcome</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Instant case updates</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Case reminders</span>
            </li>
          </ul>
        </div>

        {/* LAWYERS COLUMN */}
        <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-5 flex flex-col shadow-2xl transition duration-200 hover:border-white/20">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-4">
            <div className="p-2 rounded-lg bg-white/5 border border-white/10" style={{ color: brandGold }}>
              <Scale className="h-4 w-4" />
            </div>
            <h2 className="text-lg font-bold tracking-wide uppercase">For Lawyers</h2>
          </div>
          <ul className="space-y-3 flex-1">
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Vast database of previous cases</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Case management systems</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Case scheduling</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Similar cases recommendation for research purposes</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Chatbot to discuss about the cases and to receive tips to win the case</span>
            </li>
          </ul>
        </div>

        {/* JUDGES COLUMN */}
        <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-5 flex flex-col shadow-2xl transition duration-200 hover:border-white/20">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3 mb-4">
            <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-white">
              <Award className="h-4 w-4" />
            </div>
            <h2 className="text-lg font-bold tracking-wide uppercase">For Judges</h2>
          </div>
          <ul className="space-y-3 flex-1">
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Case management system</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Work calendar</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Case overall data in one shot available when hearing</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: brandGold }} />
              <span className="text-xs font-medium text-slate-200">Suggesting questions to ask in court to finalize the decision in one sitting</span>
            </li>
          </ul>
        </div>

      </div>

      {/* 3. FOOTER & ACTIVE DEVELOPMENT BADGE (Scaled down) */}
      <div className="relative z-10 w-full text-center mt-12 px-6 flex flex-col items-center gap-3">
        {/* Active Development Badge successfully moved here */}
        <span className="inline-flex items-center gap-1.2 px-2.5 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-500 text-[10px] font-bold tracking-wider uppercase animate-pulse shadow-md">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> Active Development Phase
        </span>
        <p className="text-[10px] text-slate-500 mt-1">
          UJI Platform — Accelerating modern courtroom workflows.
        </p>
      </div>

    </main>
  );
}