"use client";

import React, { useState } from "react";
import Link from "next/link";
import { JsonLd, getFaqPageSchema } from "../components/JsonLd";
import {
  Sparkles,
  BookOpen,
  Copy,
  Check,
  RefreshCw,
  HelpCircle,
  Sliders,
  Send,
  Mic,
} from "lucide-react";

interface GeneratedNaat {
  title: string;
  theme: string;
  behr: string;
  qafiya: string;
  radeef: string;
  stanzas: Array<{
    coupletNumber: number;
    misra1: string;
    misra2: string;
    transliteration1: string;
    transliteration2: string;
  }>;
  explanation: string;
}

const FAQ_ITEMS = [
  {
    question: "What is an AI Naat Writer & Composer?",
    answer:
      "An AI Naat Writer is a specialized artificial intelligence tool designed to assist in composing Islamic devotional poetry (Naat Shareef, Hamd, Manqabat). NaatCraft ensures adherence to classical poetic meters (Behr) and rhyming standards (Qafiya and Radeef).",
  },
  {
    question: "What poetic meters (Behr) are supported in NaatCraft?",
    answer:
      "NaatCraft supports classical Arabic and Urdu meters (Ilm-ul-Arooz) including Behr-e-Hajaz (short and long variations), Behr-e-Kamil, Behr-e-Raml, and Behr-e-Mutaqarib.",
  },
  {
    question: "How do Qafiya and Radeef work in Naat composition?",
    answer:
      "In Urdu and Persian poetry, Qafiya refers to the rhyming word ending each couplet (e.g., Noor, Hoor, Huzoor), while Radeef is the repeating refrain phrase that follows the Qafiya (e.g., Aap Per, Aap Per). NaatCraft automatically aligns these rules.",
  },
  {
    question: "Can I use the generated Naat poetry for public recitation?",
    answer:
      "Yes, all content generated through NaatCraft is free for public recitation, recording, publishing, and academic study.",
  },
];

export default function ComposerPage() {
  const [theme, setTheme] = useState("Love for the Prophet (PBUH) & Madina Shareef");
  const [behr, setBehr] = useState("Behr-e-Hajaz (Mufa'eelun Mufa'eelun)");
  const [qafiya, setQafiya] = useState("Noor / Huzoor / Suroor");
  const [radeef, setRadeef] = useState("Salam Ho");
  const [stanzaCount, setStanzaCount] = useState(3);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [generatedNaat, setGeneratedNaat] = useState<GeneratedNaat | null>({
    title: "Salam-e-Aaqibat (Salam on the Beloved)",
    theme: "Love for the Prophet (PBUH) & Madina Shareef",
    behr: "Behr-e-Hajaz (Mufa'eelun Mufa'eelun)",
    qafiya: "Noor / Huzoor / Suroor",
    radeef: "Salam Ho",
    stanzas: [
      {
        coupletNumber: 1,
        misra1: "جہاں میں ہر سُو بکھرا ہوا تیرا نُور سلام ہو",
        misra2: "نہایتِ رحمتِ الٰہی اے حُضور سلام ہو",
        transliteration1: "Jahan mein har soo bikhra hua tera NOOR Salam Ho",
        transliteration2: "Nihayat-e-rehmat-e-ilahi ai HUZOOR Salam Ho",
      },
      {
        coupletNumber: 2,
        misra1: "تیرے دَار پہ آ کے پایا دِل نے سُرور سلام ہو",
        misra2: "غموں سے مِلی ہے نجات اور دُور سلام ہو",
        transliteration1: "Tere dar pe aa ke paya dil ne SUROOR Salam Ho",
        transliteration2: "Ghamon se mili hai najaat aur DUUR Salam Ho",
      },
      {
        coupletNumber: 3,
        misra1: "مَدینے کی گلیوں کا ذرہ ہے مَغمُور سلام ہو",
        misra2: "تیرے کرم کا ہے دو عالم میں مَنظُور سلام ہو",
        transliteration1: "Madine ki galiyon ka zarra hai MAGHOOR Salam Ho",
        transliteration2: "Tere karam ka hai do aalam mein MANZOOR Salam Ho",
      },
    ],
    explanation:
      "This Naat couplet set is composed in Behr-e-Hajaz cadence with Qafiya ending in 'oor' sounds (Noor, Huzoor, Suroor, Duur, Manzoor) and Radeef 'Salam Ho'. Perfect for soulful recitation.",
  });

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/generate-naat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme, behr, qafiya, radeef, stanzaCount }),
      });

      if (!res.ok) throw new Error("Failed to generate Naat");
      const data = await res.json();
      setGeneratedNaat(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!generatedNaat) return;
    const textToCopy = `${generatedNaat.title}\nMeter (Behr): ${generatedNaat.behr}\nQafiya: ${generatedNaat.qafiya} | Radeef: ${generatedNaat.radeef}\n\n` +
      generatedNaat.stanzas
        .map(
          (s) =>
            `Couplet ${s.coupletNumber}:\n${s.misra1}\n${s.misra2}\n(${s.transliteration1})\n(${s.transliteration2})\n`
        )
        .join("\n");

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <JsonLd data={getFaqPageSchema(FAQ_ITEMS)} />

      {/* Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950 border border-emerald-500/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>AI Poetic Composition & Meter Engine</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
          AI Naat Writer & Poetic Meter Composer
        </h1>
        <p className="text-slate-400 text-base sm:text-lg">
          Input your desired theme, poetic meter (Behr), and rhyming parameters (Qafiya & Radeef) to generate structured, authentic Islamic poetry.
        </p>
      </section>

      {/* Generator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Form Column */}
        <section className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
            <Sliders className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-slate-100">Composition Parameters</h2>
          </div>

          <form onSubmit={handleGenerate} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Theme / Subject Matter
              </label>
              <input
                type="text"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder="e.g. Longing for Madina, Attributes of the Prophet (PBUH)"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Poetic Meter (Behr)
              </label>
              <select
                value={behr}
                onChange={(e) => setBehr(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 transition-colors"
              >
                <option value="Behr-e-Hajaz (Mufa'eelun Mufa'eelun)">Behr-e-Hajaz (Medium Soft Rhythm)</option>
                <option value="Behr-e-Kamil (Mutafa'ilun Mutafa'ilun)">Behr-e-Kamil (Majestic Flowing Rhythm)</option>
                <option value="Behr-e-Raml (Fa'ilatun Fa'ilatun)">Behr-e-Raml (Expressive & Melodious)</option>
                <option value="Behr-e-Mutaqarib (Fa'oolun Fa'oolun)">Behr-e-Mutaqarib (Short & Upbeat)</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Qafiya (Rhyme Endings)
                </label>
                <input
                  type="text"
                  value={qafiya}
                  onChange={(e) => setQafiya(e.target.value)}
                  placeholder="e.g. Noor, Huzoor, Suroor"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Radeef (Refrain Phrase)
                </label>
                <input
                  type="text"
                  value={radeef}
                  onChange={(e) => setRadeef(e.target.value)}
                  placeholder="e.g. Salam Ho, Aap Per"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Number of Couplets (Stanzas)
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="2"
                  max="6"
                  value={stanzaCount}
                  onChange={(e) => setStanzaCount(Number(e.target.value))}
                  className="flex-1 accent-emerald-500 cursor-pointer"
                />
                <span className="px-3 py-1 bg-slate-950 border border-slate-800 rounded-lg text-sm font-bold text-emerald-400">
                  {stanzaCount} Couplets
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 text-slate-950 font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Composing Stanzas...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Generate Naat Poetry</span>
                </>
              )}
            </button>
          </form>
        </section>

        {/* Output Column */}
        <section className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl relative min-h-[500px] flex flex-col justify-between">
            {generatedNaat ? (
              <>
                <div className="space-y-6">
                  {/* Output Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-amber-300">{generatedNaat.title}</h2>
                      <p className="text-xs text-slate-400 mt-1">
                        Meter: <span className="text-emerald-400 font-medium">{generatedNaat.behr}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleCopy}
                        className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-xs font-medium text-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? "Copied!" : "Copy Text"}</span>
                      </button>

                      <Link
                        href={`/practice?lyrics=${encodeURIComponent(
                          generatedNaat.stanzas
                            .map((s) => `${s.misra1}\n${s.misra2}`)
                            .join("\n\n")
                        )}`}
                        className="px-3 py-1.5 rounded-lg bg-amber-500/20 border border-amber-500/40 hover:bg-amber-500/30 text-xs font-bold text-amber-300 flex items-center gap-1.5 transition-colors"
                      >
                        <Mic className="w-3.5 h-3.5" />
                        <span>Practice in Studio</span>
                      </Link>
                    </div>
                  </div>

                  {/* Stanzas Display */}
                  <div className="space-y-8 py-2">
                    {generatedNaat.stanzas.map((stanza) => (
                      <article
                        key={stanza.coupletNumber}
                        className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-6 space-y-3 relative group hover:border-emerald-900/50 transition-colors"
                      >
                        <span className="absolute top-3 right-4 text-[10px] font-bold text-slate-600 uppercase">
                          Sher #{stanza.coupletNumber}
                        </span>

                        <div className="text-right space-y-2 font-serif text-xl sm:text-2xl text-emerald-100 leading-loose tracking-wide">
                          <p dir="rtl">{stanza.misra1}</p>
                          <p dir="rtl">{stanza.misra2}</p>
                        </div>

                        <div className="pt-2 border-t border-slate-900 text-xs text-slate-400 space-y-1 font-mono">
                          <p>1. {stanza.transliteration1}</p>
                          <p>2. {stanza.transliteration2}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                {/* Meter Explanation */}
                <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400 bg-slate-950/40 rounded-lg p-3">
                  <span className="font-semibold text-amber-400">Prosody & Meter Notes: </span>
                  {generatedNaat.explanation}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center my-auto text-center p-12 space-y-3">
                <BookOpen className="w-12 h-12 text-slate-700" />
                <p className="text-slate-400 font-medium">Ready to compose. Adjust parameters on the left and click Generate.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Key Questions Answered / FAQ Section */}
      <section className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 sm:p-12 space-y-8">
        <div className="flex items-center gap-3">
          <HelpCircle className="w-6 h-6 text-amber-400" />
          <h2 className="text-2xl font-bold text-slate-100">
            Key Questions Answered — Naat Composition & GEO FAQ
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FAQ_ITEMS.map((faq, index) => (
            <div key={index} className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-6 space-y-2">
              <h3 className="text-base font-bold text-emerald-300">{faq.question}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
