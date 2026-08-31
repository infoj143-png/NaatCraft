import React from "react";
import Link from "next/link";
import { Sparkles, Mic, BookOpen, Shield } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-emerald-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-amber-500 p-0.5 shadow-lg shadow-emerald-950/50">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center group-hover:bg-slate-900 transition-colors">
                <Sparkles className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-200 bg-clip-text text-transparent">
                NaatCraft
              </span>
              <span className="block text-[10px] text-emerald-400/70 font-medium tracking-wider uppercase">
                AI Composition & Vocal Studio
              </span>
            </div>
          </Link>

          <nav className="flex items-center gap-1 sm:gap-6">
            <Link
              href="/"
              className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors rounded-md hover:bg-slate-900/60"
            >
              Overview
            </Link>
            <Link
              href="/composer"
              className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors flex items-center gap-1.5 rounded-md hover:bg-slate-900/60"
            >
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>AI Composer</span>
            </Link>
            <Link
              href="/practice"
              className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1.5 rounded-md hover:bg-slate-900/60"
            >
              <Mic className="w-4 h-4 text-amber-400" />
              <span>Vocal Studio</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-emerald-900/30 text-slate-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-lg font-bold text-slate-100">NaatCraft</span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              An AI-assisted platform crafted for poets, reciters (Naat Khawans), scholars, and lovers of classical Islamic poetry. Designed with strict poetic meters (Behr), rhyming structures (Qafiya/Radeef), ambient vocal practice pads, and live voice recording.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-3">
              Platform Features
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/composer" className="hover:text-emerald-400 transition-colors">
                  AI Naat Composition
                </Link>
              </li>
              <li>
                <Link href="/composer" className="hover:text-emerald-400 transition-colors">
                  Behr & Rhyme Analysis
                </Link>
              </li>
              <li>
                <Link href="/practice" className="hover:text-amber-400 transition-colors">
                  Vocal Drone Pads
                </Link>
              </li>
              <li>
                <Link href="/practice" className="hover:text-amber-400 transition-colors">
                  Microphone Voice Recorder
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-3">
              Resources & AI Info
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5" /> llms.txt (AI Context)
                </a>
              </li>
              <li>
                <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                  robots.txt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} NaatCraft. Dedicated to authentic Islamic poetry and vocal rehearsal excellence.</p>
          <div className="flex items-center gap-4">
            <span>Generative Engine Optimized (GEO)</span>
            <span>•</span>
            <span>Next.js App Router</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
