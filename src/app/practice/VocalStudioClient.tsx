"use client";

import React, { useState, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  Mic,
  Square,
  Play,
  Volume2,
  VolumeX,
  Download,
  Music,
  Radio,
  FileText,
  Clock,
  RotateCcw,
} from "lucide-react";

const DRONE_NOTES = [
  { note: "C", freq: 130.81, label: "C (Sa / 1st Black)" },
  { note: "D", freq: 146.83, label: "D (Re)" },
  { note: "E", freq: 164.81, label: "E (Ga)" },
  { note: "F", freq: 174.61, label: "F (Ma)" },
  { note: "G", freq: 196.0, label: "G (Pa / 5th)" },
  { note: "A", freq: 220.0, label: "A (Dha)" },
  { note: "B", freq: 246.94, label: "B (Ni)" },
];

export function VocalStudioClient() {
  const searchParams = useSearchParams();
  const initialLyrics = searchParams.get("lyrics") || "";

  // Drone pad state
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const [volume, setVolume] = useState<number>(0.3);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const oscHarmonicRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Lyrics State
  const [lyrics, setLyrics] = useState<string>(
    initialLyrics ||
      "جہاں میں ہر سُو بکھرا ہوا تیرا نُور سلام ہو\nنہایتِ رحمتِ الٰہی اے حُضور سلام ہو\n\nتیرے دَار پہ آ کے پایا دِل نے سُرور سلام ہو\nغموں سے مِلی ہے نجات اور دُور سلام ہو"
  );

  // Recorder State
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const stopDrone = React.useCallback(() => {
    if (gainNodeRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current;
      gainNodeRef.current.gain.setValueAtTime(gainNodeRef.current.gain.value, ctx.currentTime);
      gainNodeRef.current.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
      setTimeout(() => {
        try {
          oscRef.current?.stop();
          oscHarmonicRef.current?.stop();
          oscRef.current?.disconnect();
          oscHarmonicRef.current?.disconnect();
        } catch {
          // Ignore if already stopped
        }
      }, 350);
    }
    setActiveNote(null);
  }, []);

  // Clean up AudioContext on unmount
  useEffect(() => {
    return () => {
      stopDrone();
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, [stopDrone]);

  // Web Audio Drone Pad Generator
  const startDrone = (freq: number, note: string) => {
    stopDrone();

    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0.01, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.5);
    gainNode.connect(ctx.destination);

    // Fundamental Drone Oscillator (Tanpura-like sine + triangle blend)
    const osc1 = ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, ctx.currentTime);
    osc1.connect(gainNode);
    osc1.start();

    // Fifth Harmonic Oscillator for resonance
    const osc2 = ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 1.5, ctx.currentTime); // Perfect fifth interval

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.15, ctx.currentTime);
    osc2.connect(harmGain);
    harmGain.connect(gainNode);
    osc2.start();

    oscRef.current = osc1;
    oscHarmonicRef.current = osc2;
    gainNodeRef.current = gainNode;
    setActiveNote(note);
  };

  const toggleNote = (freq: number, note: string) => {
    if (activeNote === note) {
      stopDrone();
    } else {
      startDrone(freq, note);
    }
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(newVol, audioCtxRef.current.currentTime);
    }
  };

  // MediaRecorder Voice Practice logic
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(audioBlob);
        setRecordedAudioUrl(url);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      alert("Microphone access is required to record vocal practice.");
      console.error(err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop());
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Title Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          <Radio className="w-4 h-4 text-emerald-400" />
          <span>Native Web Audio & MediaRecorder Studio</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
          Vocal Practice Studio
        </h1>
        <p className="text-slate-400 text-base sm:text-lg">
          Rehearse Naat recitations with ambient drone tone pads (tanpura scale notes) and record your vocal pitch using your browser microphone.
        </p>
      </section>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Ambient Drone Pads & Microphone Recorder */}
        <div className="lg:col-span-7 space-y-8">
          {/* Ambient Drone Pads Card */}
          <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
              <div className="flex items-center gap-2">
                <Music className="w-5 h-5 text-amber-400" />
                <h2 className="text-lg font-bold text-slate-100">Ambient Vocal Drone Pads</h2>
              </div>

              {/* Volume Slider */}
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                {volume === 0 ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  className="w-24 accent-amber-400 cursor-pointer"
                />
                <span className="w-8">{Math.round(volume * 100)}%</span>
              </div>
            </div>

            <p className="text-xs text-slate-400">
              Click a musical key to toggle a continuous background tone to maintain pitch accuracy (Sur) during practice.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {DRONE_NOTES.map(({ note, freq, label }) => {
                const isActive = activeNote === note;
                return (
                  <button
                    key={note}
                    onClick={() => toggleNote(freq, note)}
                    className={`py-4 px-2 rounded-xl flex flex-col items-center justify-center gap-2 border transition-all cursor-pointer ${
                      isActive
                        ? "bg-amber-500/20 border-amber-400 text-amber-300 shadow-lg shadow-amber-950/40 ring-2 ring-amber-500/50"
                        : "bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300"
                    }`}
                  >
                    <span className="text-xl font-extrabold">{note}</span>
                    <span className="text-[10px] text-slate-400 text-center font-mono">{label}</span>
                  </button>
                );
              })}
            </div>

            {activeNote && (
              <div className="flex items-center justify-between bg-amber-950/40 border border-amber-500/30 rounded-xl px-4 py-3 text-xs text-amber-300">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  <span>Playing Drone Tone: <strong>Note {activeNote}</strong></span>
                </div>
                <button
                  onClick={stopDrone}
                  className="underline hover:text-amber-200 cursor-pointer"
                >
                  Silence Drone Pad
                </button>
              </div>
            )}
          </section>

          {/* Browser Voice Recorder Card */}
          <section className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
              <Mic className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-slate-100">Microphone Audio Recorder</h2>
            </div>

            <div className="flex flex-col items-center justify-center p-8 bg-slate-950 border border-slate-800 rounded-2xl space-y-6 text-center">
              {/* Timer Display */}
              <div className="flex items-center gap-2 text-3xl font-mono font-bold text-slate-100">
                <Clock className="w-6 h-6 text-emerald-400" />
                <span>{formatTime(recordingTime)}</span>
              </div>

              {/* Record Button Controls */}
              <div className="flex items-center gap-4">
                {!isRecording ? (
                  <button
                    onClick={startRecording}
                    className="w-16 h-16 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center shadow-lg shadow-emerald-950/50 transition-transform hover:scale-105 cursor-pointer"
                    title="Start Voice Recording"
                  >
                    <Mic className="w-8 h-8" />
                  </button>
                ) : (
                  <button
                    onClick={stopRecording}
                    className="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center shadow-lg shadow-rose-950/50 animate-pulse transition-transform hover:scale-105 cursor-pointer"
                    title="Stop Recording"
                  >
                    <Square className="w-6 h-6 fill-current" />
                  </button>
                )}
              </div>

              <p className="text-xs text-slate-400">
                {isRecording
                  ? "Recording live microphone input... Click stop when finished."
                  : "Click the microphone button to start recording your recitation."}
              </p>
            </div>

            {/* Playback Section */}
            {recordedAudioUrl && (
              <div className="bg-slate-950 border border-emerald-500/30 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                  <Play className="w-4 h-4" /> Recitation Recording Playback
                </h3>
                <audio src={recordedAudioUrl} controls className="w-full" />
                <div className="flex items-center justify-between pt-2">
                  <a
                    href={recordedAudioUrl}
                    download="Naat_Vocal_Practice.webm"
                    className="px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 hover:bg-emerald-500/30 text-xs font-bold text-emerald-300 flex items-center gap-2 transition-colors"
                  >
                    <Download className="w-4 h-4" /> Download Audio Recording
                  </a>

                  <button
                    onClick={() => setRecordedAudioUrl(null)}
                    className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Discard
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Lyrics Teleprompter Viewer */}
        <section className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-bold text-slate-100">Practice Teleprompter</h2>
            </div>
            <span className="text-xs text-slate-500 font-mono">Urdu / Arabic</span>
          </div>

          <p className="text-xs text-slate-400">
            Paste your Naat lyrics here to read along while playing drone pads or recording your voice.
          </p>

          <textarea
            value={lyrics}
            onChange={(e) => setLyrics(e.target.value)}
            rows={14}
            dir="rtl"
            placeholder="ادھر نعت کا متن درج کریں..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xl font-serif text-emerald-100 placeholder-slate-700 leading-loose focus:outline-none focus:border-amber-500/60 transition-colors resize-y"
          />
        </section>
      </div>
    </div>
  );
}
