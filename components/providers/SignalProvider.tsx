"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export interface ChapterMeta {
  id: string;
  num: string;
  label: string;
}

export const PORTFOLIO_CHAPTERS: ChapterMeta[] = [
  { id: "intro", num: "01", label: "Intro" },
  { id: "home", num: "02", label: "Hero" },
  { id: "work", num: "03", label: "Projects" },
  { id: "experience", num: "04", label: "Experience" },
  { id: "skills", num: "05", label: "Skills" },
  { id: "achievements", num: "06", label: "Achievements" },
  { id: "certifications", num: "07", label: "Certifications" },
  { id: "hackathons", num: "08", label: "Hackathons" },
  { id: "workshops", num: "09", label: "Workshops" },
  { id: "contact", num: "10", label: "Contact" },
];

export const TOTAL_SIGNALS = 7;

interface SignalContextValue {
  scrollProgress: number;
  activeChapter: ChapterMeta;
  discoveredSignals: string[];
  discoverSignal: (id: string) => void;
  lastSignalNotice: string | null;
  inspectMode: boolean;
  toggleInspectMode: () => void;
  secretOpen: boolean;
  setSecretOpen: (open: boolean) => void;
  reducedMotion: boolean;
}

const SignalContext = createContext<SignalContextValue | null>(null);

export function useSignal() {
  const ctx = useContext(SignalContext);
  if (!ctx) {
    throw new Error("useSignal must be used inside SignalProvider");
  }
  return ctx;
}

export function SignalProvider({ children }: { children: React.ReactNode }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState<ChapterMeta>(PORTFOLIO_CHAPTERS[0]);
  const [discoveredSignals, setDiscoveredSignals] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.sessionStorage.getItem("jeevan_signals_v1");
      const parsed = raw ? (JSON.parse(raw) as unknown) : [];
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
    } catch {
      return [];
    }
  });
  const [lastSignalNotice, setLastSignalNotice] = useState<string | null>(null);
  const [inspectMode, setInspectMode] = useState(false);
  const [secretOpen, setSecretOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    const raf = window.requestAnimationFrame(update);
    mq.addEventListener("change", update);
    return () => {
      window.cancelAnimationFrame(raf);
      mq.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      setScrollProgress(pct);

      const probeY = window.scrollY + window.innerHeight * 0.35;
      let current = PORTFOLIO_CHAPTERS[0];
      for (const ch of PORTFOLIO_CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= probeY) {
          current = ch;
        }
      }
      setActiveChapter(current);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;
      if (isTyping) return;

      if (e.key.toLowerCase() === "i" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        setInspectMode((prev) => !prev);
      } else if (e.key === "Escape" && secretOpen) {
        setSecretOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [secretOpen]);

  useEffect(() => {
    if (inspectMode) {
      document.documentElement.setAttribute("data-signal-inspect", "true");
    } else {
      document.documentElement.removeAttribute("data-signal-inspect");
    }
  }, [inspectMode]);

  const discoverSignal = useCallback((id: string) => {
    setDiscoveredSignals((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        window.sessionStorage.setItem("jeevan_signals_v1", JSON.stringify(next));
      } catch {
        /* ignore storage denial */
      }
      setLastSignalNotice(`Signal ${next.length} / ${TOTAL_SIGNALS} discovered`);
      window.setTimeout(() => setLastSignalNotice(null), 2600);
      if (next.length >= TOTAL_SIGNALS) {
        window.setTimeout(() => setSecretOpen(true), 450);
      }
      return next;
    });
  }, []);

  const toggleInspectMode = useCallback(() => {
    setInspectMode((prev) => !prev);
  }, []);

  useEffect(() => {
    const shatteredSet = new Set<string>();
    const onShatter = (e: Event) => {
      const detail = (e as CustomEvent<{ text?: string }>).detail;
      const key = detail?.text?.trim();
      if (!key || shatteredSet.has(key)) return;
      shatteredSet.add(key);
      if (shatteredSet.size === 5) {
        setLastSignalNotice("Prism Resonance Unlocked · Director's Cut");
        window.setTimeout(() => setLastSignalNotice(null), 3000);
        setSecretOpen(true);
      }
    };
    window.addEventListener("jeevan:shatter", onShatter);
    return () => window.removeEventListener("jeevan:shatter", onShatter);
  }, []);

  return (
    <SignalContext.Provider
      value={{
        scrollProgress,
        activeChapter,
        discoveredSignals,
        discoverSignal,
        lastSignalNotice,
        inspectMode,
        toggleInspectMode,
        secretOpen,
        setSecretOpen,
        reducedMotion,
      }}
    >
      {children}
    </SignalContext.Provider>
  );
}

const SIGNAL_COLORS = {
  red: "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.65)]",
  blue: "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.65)]",
  purple: "bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.65)]",
  emerald: "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.65)]",
  amber: "bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.65)]",
  cyan: "bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.65)]",
  rose: "bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.65)]",
} as const;

export function SignalNode({
  id,
  color = "red",
  label,
  className = "",
}: {
  id: string;
  color?: keyof typeof SIGNAL_COLORS;
  label: string;
  className?: string;
}) {
  const { discoveredSignals, discoverSignal, inspectMode } = useSignal();
  const found = discoveredSignals.includes(id);

  return (
    <button
      type="button"
      onClick={() => discoverSignal(id)}
      data-signal-cursor={found ? "Captured" : "Signal"}
      aria-label={found ? `${label} (discovered)` : `Discover hidden signal: ${label}`}
      title={found ? `${label} · Signal captured` : "Hidden Signal"}
      className={`group relative inline-flex size-4 items-center justify-center rounded-full transition-transform duration-300 hover:scale-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${className}`}
    >
      <span
        className={`block rounded-full transition-all duration-300 ${SIGNAL_COLORS[color]} ${
          found ? "size-2.5 opacity-100" : inspectMode ? "size-2.5 animate-ping opacity-90" : "size-1.5 opacity-60 group-hover:size-2.5 group-hover:opacity-100"
        }`}
      />
    </button>
  );
}
