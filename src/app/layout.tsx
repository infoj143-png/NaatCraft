import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header, Footer } from "./components/HeaderFooter";
import { JsonLd, getWebApplicationSchema } from "./components/JsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://naatcraft.com"),
  title: {
    default: "NaatCraft — AI Naat Writing, Composition & Vocal Practice Studio",
    template: "%s | NaatCraft",
  },
  description:
    "Empowering reciters and poets with AI-assisted Islamic poetry (Naat Shareef) composition, poetic meter (Behr) matching, Qafiya rhyming tools, ambient vocal drone pads, and live voice recording.",
  keywords: [
    "AI Naat Writer",
    "Islamic Poetry Composer",
    "Naat Composition",
    "Vocal Practice Studio",
    "Naat Khawan Practice",
    "Behr Meter Generator",
    "Urdu Poetry Rhymes",
    "Qafiya and Radeef",
    "Islamic Vocal Training",
  ],
  authors: [{ name: "NaatCraft Team", url: "https://naatcraft.com" }],
  creator: "NaatCraft",
  publisher: "NaatCraft",
  openGraph: {
    title: "NaatCraft — AI Naat Writing & Vocal Practice Studio",
    description:
      "Compose Islamic poetry in classical meters (Behr) and rehearse vocals with ambient drone pads and built-in audio recording.",
    url: "https://naatcraft.com",
    siteName: "NaatCraft",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NaatCraft — AI Naat Writing & Vocal Practice Studio",
    description:
      "AI Islamic poetry composition, meter matching, and vocal practice studio for reciters.",
    creator: "@naatcraft",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
        <JsonLd data={getWebApplicationSchema()} />
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
