import React from "react";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function getWebApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "NaatCraft",
    "url": "https://naatcraft.com",
    "description": "AI-powered Naat writing, poetic meter composition (Behr), rhyming scheme generator, and vocal practice studio for reciters and poets.",
    "applicationCategory": "EducationalApplication, MultimediaApplication",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": [
      "AI Islamic Poetry Composition",
      "Urdu & Arabic Poetic Meter (Behr) Assistance",
      "Qafiya & Radeef Rhyming Helper",
      "Web Audio Ambient Vocal Drone Pads",
      "In-Browser Microphone Voice Recording Studio"
    ],
    "creator": {
      "@type": "Organization",
      "name": "NaatCraft",
      "url": "https://naatcraft.com"
    }
  };
}

export function getFaqPageSchema(faqItems: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };
}
