import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Mic, BookOpen, Music2, Cpu, ArrowRight, Radio, Volume2 } from "lucide-react";

export const metadata: Metadata = {
  title: "NaatCraft — AI Naat Writing, Composition & Vocal Practice Studio",
  description:
    "The premier AI-powered platform for writing traditional Islamic Naat poetry, matching prosodic meters (Behr), generating rhyming schemes (Qafiya/Radeef), and practicing vocals with ambient drone pads.",
  keywords: [
    "AI Naat Writing",
    "Islamic Poetry Composer",
    "Naat Practice Studio",
    "Urdu Behr Meter",
    "Qafiya Radeef Generator",
    "Naat Khawan Vocal Training",
  ],
  openGraph: {
    title: "NaatCraft — AI Naat Writing & Vocal Practice Studio",
    description:
      "Craft authentic Islamic poetry in classical meters and train your vocal pitch with ambient drone pads.",
    url: "https://naatcraft.com",
    type: "website",
  },
};

export default function Home() {
  return (
    <div className="space-y-24 py-12">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-8">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs font-semibold tracking-wide uppercase">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Next-Generation AI Islamic Literature Platform</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
          Craft Inspired <span className="bg-gradient-to-r from-emerald-400 via-amber-300 to-emerald-200 bg-clip-text text-transparent">Islamic Poetry</span> & Practice Your Vocals
        </h1>

        <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
          NaatCraft combines artificial intelligence with classical Urdu & Arabic prosody (<span className="text-amber-300 font-medium">Ilm-ul-Arooz</span>). Generate structured Naat stanzas in authentic meters and rehearse pitch with ambient vocal drone pads.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/composer"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-slate-950 font-bold text-base shadow-xl shadow-emerald-950/60 flex items-center justify-center gap-2 group transition-all transform hover:-translate-y-0.5"
          >
            <BookOpen className="w-5 h-5 text-slate-950" />
            <span>Launch AI Naat Composer</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/practice"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 border border-amber-500/30 hover:border-amber-400/60 hover:bg-slate-850 text-slate-200 font-bold text-base flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
          >
            <Mic className="w-5 h-5 text-amber-400" />
            <span>Open Vocal Practice Studio</span>
          </Link>
        </div>
      </section>

      {/* Primary Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl font-bold text-slate-100">
            Engineered for Reciters, Poets, & Islamic Scholars
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Everything you need for composition, meter verification, rhyming alignment, and vocal studio training in one unified platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <article className="bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-8 space-y-4 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">AI Meter (Behr) Matching</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Generate poetry locked to classical poetic meters like <em>Behr-e-Hajaz</em>, <em>Behr-e-Kamil</em>, and <em>Behr-e-Raml</em> with precise syllable cadence.
            </p>
          </article>

          <article className="bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-8 space-y-4 transition-all">
            <div className="w-12 h-12 rounded-xl bg-amber-950 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Music2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">Qafiya & Radeef Assistant</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Ensure perfect rhyming structure. Get AI suggestions for rhyming words (Qafiya) and repeating refrain phrases (Radeef) to elevate your poetry.
            </p>
          </article>

          <article className="bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-8 space-y-4 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Radio className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">Vocal Pitch & Drone Studio</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Practice Naat recitation over ambient tone pads (tanpura style drone notes C, D, E, F, G, A, B) and record your voice directly in your browser.
            </p>
          </article>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-slate-900/40 border-y border-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold text-slate-100">How NaatCraft Elevates Your Recitation</h2>
            <p className="text-slate-400 max-w-lg mx-auto">
              A streamlined 3-step workflow from ideation to vocal practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center border border-emerald-500/40">
                1
              </div>
              <h3 className="text-lg font-semibold text-slate-200">Select Theme & Meter</h3>
              <p className="text-sm text-slate-400">
                Choose devotion themes (Madina, Seerah, Love for the Prophet PBUH) and set your preferred Behr meter.
              </p>
            </div>

            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center border border-amber-500/40">
                2
              </div>
              <h3 className="text-lg font-semibold text-slate-200">Generate & Edit Stanzas</h3>
              <p className="text-sm text-slate-400">
                Receive beautifully crafted couplets with detailed Qafiya/Radeef analysis and citation-ready formatting.
              </p>
            </div>

            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center border border-emerald-500/40">
                3
              </div>
              <h3 className="text-lg font-semibold text-slate-200">Rehearse with Ambient Pads</h3>
              <p className="text-sm text-slate-400">
                Load your lyrics into the Vocal Practice Studio, select your pitch drone key, and record your performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition / Call to Action Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-amber-950 border border-emerald-800/40 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100">
            Ready to Compose & Recite Beautiful Naats?
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto text-base">
            Start using NaatCraft today — no registration required. Generate poetic couplets and practice pitch control directly in your browser.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/composer"
              className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg flex items-center gap-2 transition-all"
            >
              <BookOpen className="w-4 h-4" /> Start Composing Now
            </Link>
            <Link
              href="/practice"
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-sm flex items-center gap-2 transition-all"
            >
              <Volume2 className="w-4 h-4 text-amber-400" /> Open Vocal Studio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
