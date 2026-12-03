"use client";

import React from "react";
import { Eye, Sparkles, X } from "lucide-react";
import { PORTFOLIO_CHAPTERS, TOTAL_SIGNALS, useSignal } from "@/components/providers/SignalProvider";

export default function SignalHUD() {
  const {
    scrollProgress,
    activeChapter,
    discoveredSignals,
    lastSignalNotice,
    inspectMode,
    toggleInspectMode,
    secretOpen,
    setSecretOpen,
  } = useSignal();

  const allFound = discoveredSignals.length >= TOTAL_SIGNALS;

  return (
    <>
      {/* Razor-thin continuous signal thread at the top of the viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-black/5"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-red-500 via-blue-500 to-purple-600 transition-transform duration-75 motion-reduce:transition-none"
          style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
        />
      </div>

      {/* Minimal optional Journey & Inspect HUD in bottom-left */}
      <div className="fixed bottom-5 left-5 z-40 hidden items-center gap-2 rounded-full border border-black/15 bg-white/90 px-3 py-1.5 text-black shadow-[0_8px_24px_rgba(0,0,0,0.1)] backdrop-blur-md sm:inline-flex">
        <span className="font-mono text-[10px] font-semibold tracking-wider text-black/70">
          {activeChapter.num}/{String(PORTFOLIO_CHAPTERS.length).padStart(2, "0")} · {activeChapter.label}
        </span>

        <span className="h-3 w-px bg-black/15" aria-hidden="true" />

        <button
          type="button"
          onClick={() => allFound && setSecretOpen(true)}
          disabled={!allFound}
          title={
            allFound
              ? "All 7 signals found — click to read secret note"
              : `Hidden Signals: ${discoveredSignals.length}/${TOTAL_SIGNALS} discovered`
          }
          className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-black/65 disabled:cursor-default"
        >
          <span className="size-1.5 rounded-full bg-purple-600" />
          <span>
            {discoveredSignals.length}/{TOTAL_SIGNALS}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleInspectMode}
          aria-pressed={inspectMode}
          title="Toggle Inspect Mode (Shortcut: I)"
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
            inspectMode
              ? "bg-black text-white"
              : "bg-black/5 text-black/70 hover:bg-black/10 hover:text-black"
          }`}
        >
          <Eye className="size-3" aria-hidden="true" />
          <span>Inspect</span>
        </button>
      </div>

      {/* Subtle Signal Discovery Toast */}
      {lastSignalNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 left-5 z-50 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-black px-3.5 py-1.5 font-mono text-[11px] font-medium text-white shadow-lg"
        >
          <Sparkles className="size-3.5 text-purple-400" aria-hidden="true" />
          <span>{lastSignalNotice}</span>
        </div>
      )}

      {/* Secret Message Modal (unlocked once all 7 signals are discovered) */}
      {secretOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Beyond the Interface — Secret Note"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSecretOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-black/15 bg-white p-7 text-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSecretOpen(false)}
              aria-label="Close secret note"
              className="absolute right-4 top-4 rounded-full p-1.5 text-black/50 transition-colors hover:bg-black/5 hover:text-black"
            >
              <X className="size-4" />
            </button>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-purple-600">
              <Sparkles className="size-3.5" aria-hidden="true" />
              7 / 7 Signals Connected
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-black">
              Beyond the Interface
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              You followed the signal all the way through. Great engineering isn&apos;t just about
              making things work — it&apos;s about crafting systems where security, motion, and
              human curiosity feel completely natural together.
            </p>
            <p className="mt-4 font-mono text-xs font-medium text-black">
              — Jeevan Kumar M · Chennai, India
            </p>
          </div>
        </div>
      )}
    </>
  );
}
