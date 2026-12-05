import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { SPEECH_LANG, pickVoice } from "@/lib/consent/speech";
import type { Lang } from "@/lib/consent/types";

export type ReadAloudStatus = "idle" | "playing" | "paused";

const GAP_MS = 120;
const KEEP_ALIVE_MS = 12_000;

function getSynth(): SpeechSynthesis | null {
  return typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;
}

/**
 * Speaks `chunks` one at a time. Changing `resetKey` (language or audit) stops any speech.
 * When the device has no voice for the language the captions still advance, so the report stays readable.
 */
export function useReadAloud(chunks: string[], lang: Lang, resetKey: string) {
  const [status, setStatus] = useState<ReadAloudStatus>("idle");
  const [index, setIndex] = useState(0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  // Kept in refs so the browser cannot garbage-collect a speaking utterance and cut it off.
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const sessionRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const watchdogRef = useRef<number | null>(null);
  const indexRef = useRef(0);
  const chunksRef = useRef(chunks);
  chunksRef.current = chunks;

  useEffect(() => {
    const synth = getSynth();
    if (!synth) return;
    const load = () => setVoices(synth.getVoices());
    load();
    synth.addEventListener?.("voiceschanged", load);
    return () => synth.removeEventListener?.("voiceschanged", load);
  }, []);

  const voice = useMemo(() => pickVoice(voices, lang), [voices, lang]);
  const voiceRef = useRef(voice);
  voiceRef.current = voice;

  const clearTimers = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (watchdogRef.current !== null) window.clearTimeout(watchdogRef.current);
    timerRef.current = null;
    watchdogRef.current = null;
  };

  /** Invalidates every pending callback, then silences the browser. */
  const halt = useCallback(() => {
    sessionRef.current += 1;
    clearTimers();
    utteranceRef.current = null;
    getSynth()?.cancel();
  }, []);

  const speakAt = useCallback((at: number, session: number) => {
    if (session !== sessionRef.current) return;
    const text = chunksRef.current[at];
    if (text === undefined || text.trim() === "") {
      if (at < chunksRef.current.length) {
        speakAt(at + 1, session);
        return;
      }
      utteranceRef.current = null;
      indexRef.current = 0;
      setIndex(0);
      setStatus("idle");
      return;
    }
    indexRef.current = at;
    setIndex(at);

    const synth = getSynth();
    const chosen = voiceRef.current;
    const started = Date.now();
    // Without a real voice the phrase can "finish" instantly; keep its caption on screen long enough to read.
    const minShown = synth && chosen ? 0 : Math.min(7000, 700 + text.length * 55);
    let done = false;
    const advance = () => {
      if (done || session !== sessionRef.current) return;
      done = true;
      if (watchdogRef.current !== null) window.clearTimeout(watchdogRef.current);
      watchdogRef.current = null;
      const wait = Math.max(GAP_MS, minShown - (Date.now() - started));
      timerRef.current = window.setTimeout(() => speakAt(at + 1, session), wait);
    };

    if (!synth) {
      advance();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = chosen ? chosen.lang.replace("_", "-") : SPEECH_LANG[lang];
    if (chosen) utterance.voice = chosen;
    utterance.rate = 0.95;
    utterance.onend = advance;
    utterance.onerror = advance;
    utteranceRef.current = utterance;
    try {
      synth.speak(utterance);
    } catch {
      advance();
      return;
    }
    // Some browsers never report the end of a phrase; move on rather than hang.
    watchdogRef.current = window.setTimeout(() => {
      if (session !== sessionRef.current) return;
      synth.cancel();
      advance();
    }, 9000 + text.length * 160);
  }, [lang]);

  const play = useCallback(() => {
    halt();
    setStatus("playing");
    speakAt(0, sessionRef.current);
  }, [halt, speakAt]);

  // Pause stops the current phrase and Resume repeats it: the browser's own pause is unreliable on Android.
  const pause = useCallback(() => {
    halt();
    setStatus("paused");
  }, [halt]);

  const resume = useCallback(() => {
    halt();
    setStatus("playing");
    speakAt(indexRef.current, sessionRef.current);
  }, [halt, speakAt]);

  const stop = useCallback(() => {
    halt();
    indexRef.current = 0;
    setIndex(0);
    setStatus("idle");
  }, [halt]);

  // Chrome silently stops speech after about 15 seconds unless it is nudged.
  useEffect(() => {
    if (status !== "playing") return;
    const id = window.setInterval(() => {
      const synth = getSynth();
      if (synth?.speaking) {
        synth.pause();
        synth.resume();
      }
    }, KEEP_ALIVE_MS);
    return () => window.clearInterval(id);
  }, [status]);

  // Language switch, new audit or leaving the page.
  useEffect(() => stop, [resetKey, stop]);

  return {
    status,
    index,
    total: chunks.length,
    caption: status === "idle" ? "" : (chunks[index] ?? ""),
    voiceName: voice?.name ?? null,
    hasVoice: voice !== null,
    play,
    pause,
    resume,
    stop,
  };
}
