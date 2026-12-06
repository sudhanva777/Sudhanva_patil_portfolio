"use client";

import { useEffect, useRef, useState } from "react";

export function useVoiceNarration(
  text: string | null,
  enabled: boolean,
  active: boolean
) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [supported, setSupported] = useState(false);
  const lastSpokenRef = useRef<string | null>(null);

  useEffect(() => {
    setSupported(
      typeof window !== "undefined" && "speechSynthesis" in window
    );
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (!enabled || !active || !text) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      if (!active) {
        lastSpokenRef.current = null;
      }
      return;
    }

    if (lastSpokenRef.current === text) return;
    lastSpokenRef.current = text;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.02;
      utterance.pitch = 1.0;
      utterance.volume = 0.85;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => v.lang.startsWith("en") && v.localService) ??
        voices.find((v) => v.lang.startsWith("en"));
      if (preferred) {
        utterance.voice = preferred;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
    }

    return () => {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    };
  }, [text, enabled, active]);

  return { isSpeaking, supported };
}
