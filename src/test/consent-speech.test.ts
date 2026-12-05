import { describe, expect, it } from "vitest";

import { runAudit } from "@/lib/consent/engine";
import { PRESETS } from "@/lib/consent/presets";
import { MAX_CHUNK, buildSpeechChunks, buildSpeechScript, chunkLine, pickVoice, sanitizeForSpeech } from "@/lib/consent/speech";
import { SECTION_TITLE } from "@/lib/consent/text";
import { LANGS } from "@/lib/consent/types";

function audit(id: string) {
  const preset = PRESETS.find((p) => p.id === id);
  if (!preset) throw new Error(`missing preset ${id}`);
  return runAudit(preset);
}

describe("DPDP section labels", () => {
  it("labels 8(7) as retention and erasure and 8(9) as the grievance contact", () => {
    expect(SECTION_TITLE.s8.ref.en).toBe("Section 8(7)");
    expect(SECTION_TITLE.s8.name.en).toBe("Data Retention & Erasure");
    expect(SECTION_TITLE.s8c.ref.en).toBe("Section 8(9)");
    expect(audit("quickcash").sections.map((s) => s.id)).toEqual(["s6", "s8", "s8c", "s11", "s12"]);
  });
});

describe("Read Aloud script", () => {
  it("speaks the actual score in each language", () => {
    const r = audit("quickcash");
    expect(buildSpeechScript(r, "en")[0]).toBe("QuickCash Instant Loan. Privacy risk score is 92 out of 100.");
    expect(buildSpeechScript(r, "kn")[0]).toBe("QuickCash Instant Loan ಆ್ಯಪ್‌ನ ಗೌಪ್ಯತಾ ಅಪಾಯದ ಅಂಕ ನೂರರಲ್ಲಿ 92 ಆಗಿದೆ.");
    expect(buildSpeechScript(r, "hi")[0]).toBe("QuickCash Instant Loan ऐप का गोपनीयता जोखिम स्कोर 100 में से 92 है।");
  });

  it("covers all five cards, every section, every revocation step and the helpline for a high-risk app", () => {
    const r = audit("quickcash");
    const text = buildSpeechScript(r, "en").join(" ");
    expect(text).toContain("High Risk");
    expect(text).toContain(r.summary.en);
    for (const p of r.permissions.filter((f) => f.severity !== "safe")) expect(text).toContain(p.explanation.en);
    for (const ref of ["Section 6", "Section 8(7)", "Section 8(9)", "Section 11", "Section 12"]) expect(text).toContain(ref);
    expect(text).toContain("Recovery");
    for (const g of r.guide) for (const step of [...g.android.en, ...g.ios.en]) expect(text).toContain(step);
    expect(text).toContain("cybercrime.gov.in");
    expect(text).toContain("1 9 3 0");
  });

  it("reads the grievance email and no helpline warning for a low-risk app", () => {
    const text = buildSpeechScript(audit("cleanpad"), "en").join(" ");
    expect(text).toContain("privacy@cleanpad.in");
    expect(text).not.toContain("cybercrime.gov.in");
  });

  it("never produces an empty or over-long chunk in any language", () => {
    for (const preset of PRESETS) {
      for (const lang of LANGS) {
        const chunks = buildSpeechChunks(runAudit(preset), lang);
        expect(chunks.length).toBeGreaterThan(5);
        for (const chunk of chunks) {
          expect(chunk.trim().length).toBeGreaterThan(0);
          expect(chunk.length).toBeLessThan(MAX_CHUNK);
        }
      }
    }
  });

  it("turns slashes into spoken words and strips symbols", () => {
    expect(sanitizeForSpeech("**Score:** 92/100 — bad 🚨", "en")).toBe("Score: 92 out of 100, bad");
    expect(sanitizeForSpeech("ಅಂಕ 92/100", "kn")).toBe("ಅಂಕ 100 ರಲ್ಲಿ 92");
    expect(sanitizeForSpeech("स्कोर92/100", "hi")).toBe("स्कोर 100 में से 92");
    expect(chunkLine("• — 🚨", "en")).toEqual([]);
    expect(chunkLine("Report at cybercrime.gov.in today.", "en")).toEqual(["Report at cybercrime.gov.in today."]);
  });

  it("picks a real Kannada or Hindi voice whatever the code format, and avoids eSpeak", () => {
    const voices = [
      { name: "eSpeak Kannada", lang: "kn-IN" },
      { name: "Google ಕನ್ನಡ", lang: "kn_IN" },
      { name: "Microsoft Swara Online (Natural) - Hindi (India)", lang: "hi-IN" },
      { name: "Lekha", lang: "hi_IN" },
      { name: "Samantha", lang: "en-US" },
    ];
    expect(pickVoice(voices, "kn")?.name).toBe("Google ಕನ್ನಡ");
    expect(pickVoice(voices, "hi")?.name).toContain("Microsoft");
    expect(pickVoice(voices, "en")?.name).toBe("Samantha");
    expect(pickVoice([{ name: "Samantha", lang: "en-US" }], "kn")).toBeNull();
  });
});
