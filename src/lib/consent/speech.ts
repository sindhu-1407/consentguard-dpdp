import { recipientLabels } from "./engine";
import {
  LEVEL_LABEL,
  PERMISSION_LABEL,
  SECTION_TITLE,
  SEVERITY_LABEL,
  SPEECH,
  STATUS_LABEL,
  UI,
  fill,
} from "./text";
import type { AuditResult, Lang } from "./types";

export const SPEECH_LANG: Record<Lang, string> = { en: "en-IN", kn: "kn-IN", hi: "hi-IN" };
export const MAX_CHUNK = 120;

/** The whole report, card by card, as lines to be spoken in the chosen language. */
export function buildSpeechScript(result: AuditResult, lang: Lang): string[] {
  const lines: string[] = [];

  // Card 1: overview
  lines.push(fill(SPEECH.score[lang], { app: result.appName, score: result.score }));
  lines.push(fill(SPEECH.level[lang], { level: LEVEL_LABEL[result.level][lang] }));
  lines.push(result.summary[lang]);

  // Card 2: permission mismatch
  lines.push(`${UI.mismatchTitle[lang]}.`);
  const flagged = result.permissions.filter((p) => p.severity !== "safe");
  if (result.permissions.length === 0) lines.push(UI.noPerms[lang]);
  else if (flagged.length === 0) lines.push(UI.guideEmpty[lang]);
  for (const finding of flagged) {
    lines.push(
      fill(SPEECH.permission[lang], {
        perm: PERMISSION_LABEL[finding.permission][lang],
        severity: SEVERITY_LABEL[finding.severity][lang],
        why: finding.explanation[lang],
      }),
    );
  }

  // Card 3: compliance and sharing
  lines.push(`${UI.complianceTitle[lang]}.`);
  for (const section of result.sections) {
    lines.push(
      fill(SPEECH.section[lang], {
        ref: SECTION_TITLE[section.id].ref[lang],
        name: SECTION_TITLE[section.id].name[lang],
        status: STATUS_LABEL[section.status][lang],
        detail: section.detail[lang],
      }),
    );
  }
  lines.push(
    fill(SPEECH.recipients[lang], {
      title: UI.recipientsTitle[lang],
      list: recipientLabels(result, lang).join(", "),
    }),
  );

  // Card 4: revocation guide
  lines.push(`${UI.guideTitle[lang]}.`);
  if (result.guide.length === 0) lines.push(UI.guideEmpty[lang]);
  for (const entry of result.guide) {
    lines.push(`${PERMISSION_LABEL[entry.permission][lang]}.`);
    for (const [label, steps] of [
      [SPEECH.android[lang], entry.android[lang]],
      [SPEECH.ios[lang], entry.ios[lang]],
    ] as const) {
      lines.push(label);
      steps.forEach((text, i) => lines.push(fill(SPEECH.step[lang], { n: i + 1, text })));
    }
  }

  // Card 5: erasure request and helpline
  lines.push(`${UI.erasureTitle[lang]}.`);
  lines.push(UI.erasureSub[lang]);
  lines.push(
    result.emailExtracted ? fill(SPEECH.email[lang], { email: result.grievanceEmail }) : UI.emailDefault[lang],
  );
  if (result.level === "high") {
    lines.push(`${UI.safetyLead[lang]} cybercrime.gov.in ${UI.safetyCall[lang]} 1 9 3 0.`);
  }
  return lines;
}

const OUT_OF: Record<Lang, (a: string, b: string) => string> = {
  en: (a, b) => `${a} out of ${b}`,
  kn: (a, b) => `${b} ರಲ್ಲಿ ${a}`,
  hi: (a, b) => `${b} में से ${a}`,
};

/** Makes a line safe for any speech voice: no symbols, emojis or markdown, and digits kept apart from letters. */
export function sanitizeForSpeech(line: string, lang: Lang): string {
  return line
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, " ")
    .replace(/(\d+)\s*\/\s*(\d+)/g, (_, a: string, b: string) => OUT_OF[lang](a, b))
    .replace(/\//g, ", ")
    .replace(/[*_#`~>|•●▪◦·]/g, " ")
    .replace(/[—–]|\s-\s|^\s*-\s+/g, ", ")
    // "permission(s)" style plurals are read as one word.
    .replace(/([\p{L}\p{M}])\(([\p{L}\p{M}]+)\)/gu, "$1$2")
    .replace(/[()[\]{}"“”]/g, ", ")
    .replace(/([\p{L}\p{M}])(\d)/gu, "$1 $2")
    .replace(/(\d)([\p{L}\p{M}])/gu, "$1 $2")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.।!?:])/g, "$1")
    .replace(/,(\s*,)+/g, ",")
    .replace(/,\s*([.।!?:])/g, "$1")
    .replace(/([.।!?:])\s*,/g, "$1")
    .replace(/^[\s,]+|[\s,]+$/g, "")
    .trim();
}

/** Cuts after any of the marks when it ends a phrase, so "cybercrime.gov.in" and emails stay whole. */
function splitAfter(text: string, marks: string): string[] {
  const parts: string[] = [];
  let start = 0;
  for (let i = 0; i < text.length; i += 1) {
    const next = text[i + 1];
    if (marks.includes(text[i] ?? "") && (next === undefined || next === " ")) {
      parts.push(text.slice(start, i + 1));
      start = i + 1;
    }
  }
  parts.push(text.slice(start));
  return parts.map((p) => p.trim()).filter((p) => p.length > 0);
}

function splitWords(text: string, max: number): string[] {
  const out: string[] = [];
  let current = "";
  for (const word of text.split(" ")) {
    if (current && current.length + 1 + word.length > max) {
      out.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  if (current) out.push(current);
  return out;
}

const SPEAKABLE = /[\p{L}\p{N}]/u;

/** One sanitized line → short phrases a browser voice can finish without cutting off. */
export function chunkLine(line: string, lang: Lang, max: number = MAX_CHUNK): string[] {
  const pieces = splitAfter(sanitizeForSpeech(line, lang), ".।!?")
    .flatMap((sentence) => (sentence.length < max ? [sentence] : splitAfter(sentence, ",")))
    .flatMap((piece) => (piece.length < max ? [piece] : splitWords(piece, max - 1)));
  // Join neighbouring phrases again while they still fit, so speech flows naturally.
  const chunks: string[] = [];
  for (const piece of pieces) {
    const last = chunks[chunks.length - 1];
    if (last !== undefined && last.length + 1 + piece.length < max) chunks[chunks.length - 1] = `${last} ${piece}`;
    else chunks.push(piece);
  }
  return chunks.filter((chunk) => SPEAKABLE.test(chunk));
}

export function buildSpeechChunks(result: AuditResult, lang: Lang): string[] {
  return buildSpeechScript(result, lang).flatMap((line) => chunkLine(line, lang));
}

export interface VoiceLike {
  name: string;
  lang: string;
}

/** Best installed voice for the language, or null when the device has none for it. */
export function pickVoice<V extends VoiceLike>(voices: readonly V[], lang: Lang): V | null {
  const exact = SPEECH_LANG[lang].toLowerCase();
  let best: V | null = null;
  let bestScore = -Infinity;
  for (const voice of voices) {
    const code = voice.lang.toLowerCase().replace("_", "-");
    if (code !== lang && !code.startsWith(`${lang}-`)) continue;
    const name = voice.name.toLowerCase();
    let score = code === exact ? 10 : 0;
    if (name.includes("google")) score += 4;
    if (name.includes("microsoft")) score += name.includes("natural") || name.includes("online") ? 5 : 3;
    if (name.includes("espeak")) score -= 20;
    if (score > bestScore) {
      best = voice;
      bestScore = score;
    }
  }
  return best;
}
