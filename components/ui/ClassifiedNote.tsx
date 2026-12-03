"use client";

import React, { useEffect, useState } from "react";
import { Lock, Unlock } from "lucide-react";

const GLYPHS = "0123456789ABCDEF#@$%";

export default function ClassifiedNote({
  secret,
  label = "CLASSIFIED NOTE",
}: {
  secret: string;
  label?: string;
}) {
  const [decrypted, setDecrypted] = useState(false);
  const [display, setDisplay] = useState(secret);

  useEffect(() => {
    if (!decrypted) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = window.requestAnimationFrame(() => setDisplay(secret));
      return () => window.cancelAnimationFrame(raf);
    }

    let step = 0;
    const totalSteps = 10;
    const timer = window.setInterval(() => {
      step += 1;
      const revealCount = Math.floor((step / totalSteps) * secret.length);
      const scrambled = secret
        .split("")
        .map((ch, idx) => {
          if (ch === " " || idx < revealCount) return ch;
          return GLYPHS[(idx + step * 3) % GLYPHS.length];
        })
        .join("");
      setDisplay(scrambled);
      if (step >= totalSteps) {
        window.clearInterval(timer);
        setDisplay(secret);
      }
    }, 32);

    return () => window.clearInterval(timer);
  }, [decrypted, secret]);

  return (
    <button
      type="button"
      onClick={() => setDecrypted((prev) => !prev)}
      data-signal-cursor={decrypted ? "Decrypted" : "Decrypt"}
      aria-expanded={decrypted}
      className={`group flex w-full items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left font-mono text-[11px] transition-all duration-200 ${
        decrypted
          ? "border-emerald-500/30 bg-emerald-500/5 text-zinc-800"
          : "border-black/15 bg-black/[0.03] text-black/60 hover:border-black/40 hover:text-black"
      }`}
    >
      {decrypted ? (
        <Unlock className="size-3 shrink-0 text-emerald-600" aria-hidden="true" />
      ) : (
        <Lock className="size-3 shrink-0 text-red-500" aria-hidden="true" />
      )}
      {decrypted ? (
        <span className="leading-snug">{display}</span>
      ) : (
        <span className="flex items-center gap-2">
          <span className="rounded bg-black px-1.5 py-0.5 text-[9px] font-bold tracking-widest text-white">
            REDACTED
          </span>
          <span className="text-[10px] tracking-wide opacity-75">
            {label} — click to decrypt
          </span>
        </span>
      )}
    </button>
  );
}
