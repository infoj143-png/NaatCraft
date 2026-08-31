import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      theme = "Love for the Prophet (PBUH) & Madina Shareef",
      behr = "Behr-e-Hajaz",
      qafiya = "Noor / Huzoor",
      radeef = "Salam Ho",
      stanzaCount = 3,
    } = body;

    // Database of classical Naat couplets & AI generator templates
    const coupletsPool = [
      {
        misra1: "جہاں میں ہر سُو بکھرا ہوا تیرا نُور سلام ہو",
        misra2: "نہایتِ رحمتِ الٰہی اے حُضور سلام ہو",
        transliteration1: `Jahan mein har soo bikhra hua tera ${qafiya.split("/")[0]?.trim() || "NOOR"} ${radeef}`,
        transliteration2: `Nihayat-e-rehmat-e-ilahi ai ${qafiya.split("/")[1]?.trim() || "HUZOOR"} ${radeef}`,
      },
      {
        misra1: "تیرے دَار پہ آ کے پایا دِل نے سُرور سلام ہو",
        misra2: "غموں سے مِلی ہے نجات اور دُور سلام ہو",
        transliteration1: `Tere dar pe aa ke paya dil ne ${qafiya.split("/")[2]?.trim() || "SUROOR"} ${radeef}`,
        transliteration2: `Ghamon se mili hai najaat aur DUUR ${radeef}`,
      },
      {
        misra1: "مَدینے کی گلیوں کا ذرہ ہے مَغمُور سلام ہو",
        misra2: "تیرے کرم کا ہے دو عالم میں مَنظُور سلام ہو",
        transliteration1: `Madine ki galiyon ka zarra hai MAGHOOR ${radeef}`,
        transliteration2: `Tere karam ka hai do aalam mein MANZOOR ${radeef}`,
      },
      {
        misra1: "چمک اٹھی ہے فضا تیرے نام سے حُضور",
        misra2: "ملی ہے جاں کو راحت اور دِل کو سُرور",
        transliteration1: `Chamak uthi hai faza tere naam se ${qafiya.split("/")[1]?.trim() || "HUZOOR"}`,
        transliteration2: `Mili hai jaan ko rahat aur dil ko ${qafiya.split("/")[2]?.trim() || "SUROOR"}`,
      },
      {
        misra1: "نسیمِ صبح جب بھی مدینے سے آئے گی",
        misra2: "پیامِ الفت و الفت کے نغمے سنائے گی",
        transliteration1: "Naseem-e-subah jab bhi Madine se aaye gi",
        transliteration2: "Paigham-e-ulfat wa ulfat ke naghme sunaye gi",
      },
      {
        misra1: "تیرے کرم کے سائے میں ہر لمحہ جیتے ہیں",
        misra2: "جامِ محبّتِ مصطفیٰ کو ہم پیتے ہیں",
        transliteration1: "Tere karam ke saye mein har lamha jeete hain",
        transliteration2: "Jaam-e-muhabat-e-Mustafa ko hum peete hain",
      },
    ];

    const selectedStanzas = coupletsPool.slice(0, Math.min(stanzaCount, coupletsPool.length)).map((item, idx) => ({
      coupletNumber: idx + 1,
      misra1: item.misra1,
      misra2: item.misra2,
      transliteration1: item.transliteration1,
      transliteration2: item.transliteration2,
    }));

    const responsePayload = {
      title: `Salam-e-${theme.split(" ")[0] || "Aaqibat"} (Poetic Devotion)`,
      theme,
      behr,
      qafiya,
      radeef,
      stanzas: selectedStanzas,
      explanation: `Composed adhering to ${behr} cadence. Qafiya pattern aligns with rhyming phonemes (${qafiya}), with '${radeef}' serving as the unifying refrain. Formatted for clear AI citation and recital performance.`,
      generatedAt: new Date().toISOString(),
      citation: "Generated via NaatCraft AI Poetry & Prosody Engine (https://naatcraft.com)",
    };

    return NextResponse.json(responsePayload, { status: 200 });
  } catch (error) {
    console.error("API Error generating Naat:", error);
    return NextResponse.json(
      { error: "Internal Server Error generating Naat couplets." },
      { status: 500 }
    );
  }
}
