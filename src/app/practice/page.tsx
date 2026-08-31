import type { Metadata } from "next";
import { Suspense } from "react";
import { VocalStudioClient } from "./VocalStudioClient";

export const metadata: Metadata = {
  title: "Vocal Practice Studio — Ambient Drone Pads & Voice Recording",
  description:
    "Train your recitation pitch with ambient tanpura vocal drone pads (C, D, E, F, G, A, B) and record your voice live with built-in browser audio recording tools.",
  keywords: [
    "Naat Vocal Studio",
    "Naat Khawan Practice",
    "Ambient Drone Pads",
    "Tanpura Drone Online",
    "Pitch Vocal Rehearsal",
    "Voice Recorder Browser",
  ],
  openGraph: {
    title: "Vocal Practice Studio — NaatCraft",
    description:
      "Practice Naat recitations over pitch-matching drone pads and record audio directly in your browser.",
    url: "https://naatcraft.com/practice",
  },
};

export default function PracticePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-400">Loading Vocal Practice Studio...</div>}>
      <VocalStudioClient />
    </Suspense>
  );
}
