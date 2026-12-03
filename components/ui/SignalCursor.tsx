"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSignal } from "@/components/providers/SignalProvider";

export default function SignalCursor() {
  const { reducedMotion, inspectMode } = useSignal();
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const raf = window.requestAnimationFrame(() => setEnabled(finePointer && !reducedMotion));
    return () => window.cancelAnimationFrame(raf);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let raf = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      }
      if (Math.abs(targetX - currentX) > 0.2 || Math.abs(targetY - currentY) > 0.2) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest("[data-signal-cursor]") as HTMLElement | null;
      const nextLabel = target?.getAttribute("data-signal-cursor") ?? "";
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));

      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] -ml-3 -mt-3 hidden lg:block"
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-all duration-200 ${
          label
            ? "size-8 border-purple-500/80 bg-purple-500/10"
            : inspectMode
              ? "size-6 border-red-500/70 bg-red-500/5"
              : "size-6 border-black/30 bg-white/10"
        }`}
      >
        <span className="size-1 rounded-full bg-red-500" />
      </div>
      {label && (
        <span className="ml-8 -mt-6 block whitespace-nowrap rounded-full bg-black px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-white shadow-sm">
          {label}
        </span>
      )}
    </div>
  );
}
