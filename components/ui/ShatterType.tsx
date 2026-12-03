"use client";

import React, { useEffect, useRef, useState } from "react";
import "./ShatterType.css";

interface ShardDef {
  clip: string;
  cx: number;
  cy: number;
  entryX: number;
  entryY: number;
  entryRot: number;
  burstX: number;
  burstY: number;
  burstRot: number;
}

/** 8 interlocking polygonal glass shards covering 0%..100% of the headline box. */
const SHARDS: ShardDef[] = [
  {
    clip: "polygon(0% 0%, 28% 0%, 22% 52%, 0% 46%)",
    cx: 0.14,
    cy: 0.24,
    entryX: -18,
    entryY: -14,
    entryRot: -6,
    burstX: -42,
    burstY: -34,
    burstRot: -16,
  },
  {
    clip: "polygon(28% 0%, 56% 0%, 48% 48%, 22% 52%)",
    cx: 0.38,
    cy: 0.24,
    entryX: -6,
    entryY: -20,
    entryRot: 4,
    burstX: -14,
    burstY: -44,
    burstRot: 11,
  },
  {
    clip: "polygon(56% 0%, 82% 0%, 74% 54%, 48% 48%)",
    cx: 0.65,
    cy: 0.25,
    entryX: 8,
    entryY: -18,
    entryRot: -5,
    burstX: 18,
    burstY: -40,
    burstRot: -12,
  },
  {
    clip: "polygon(82% 0%, 100% 0%, 100% 52%, 74% 54%)",
    cx: 0.9,
    cy: 0.26,
    entryX: 20,
    entryY: -12,
    entryRot: 7,
    burstX: 44,
    burstY: -30,
    burstRot: 18,
  },
  {
    clip: "polygon(0% 46%, 22% 52%, 30% 100%, 0% 100%)",
    cx: 0.14,
    cy: 0.74,
    entryX: -20,
    entryY: 16,
    entryRot: 6,
    burstX: -46,
    burstY: 32,
    burstRot: 15,
  },
  {
    clip: "polygon(22% 52%, 48% 48%, 54% 100%, 30% 100%)",
    cx: 0.39,
    cy: 0.75,
    entryX: -6,
    entryY: 22,
    entryRot: -4,
    burstX: -16,
    burstY: 44,
    burstRot: -10,
  },
  {
    clip: "polygon(48% 48%, 74% 54%, 78% 100%, 54% 100%)",
    cx: 0.64,
    cy: 0.76,
    entryX: 10,
    entryY: 20,
    entryRot: 5,
    burstX: 20,
    burstY: 42,
    burstRot: 12,
  },
  {
    clip: "polygon(74% 54%, 100% 52%, 100% 100%, 78% 100%)",
    cx: 0.88,
    cy: 0.76,
    entryX: 22,
    entryY: 14,
    entryRot: -7,
    burstX: 46,
    burstY: 34,
    burstRot: -17,
  },
];

export interface ShatterTypeProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "div" | "span";
  className?: string;
  style?: React.CSSProperties;
}

export default function ShatterType({
  text,
  as: Tag = "h2",
  className = "",
  style,
}: ShatterTypeProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [assembled, setAssembled] = useState(false);
  const [shattered, setShattered] = useState(false);
  const [resonated, setResonated] = useState(false);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    const rafId = window.requestAnimationFrame(sync);
    media.addEventListener("change", sync);

    const el = rootRef.current;
    if (!el) {
      return () => {
        window.cancelAnimationFrame(rafId);
        media.removeEventListener("change", sync);
      };
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAssembled(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);

    return () => {
      window.cancelAnimationFrame(rafId);
      media.removeEventListener("change", sync);
      io.disconnect();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || shattered) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setCursor({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const handlePointerLeave = () => {
    setCursor(null);
  };

  const handleClick = () => {
    if (reduced) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setShattered(true);
    setResonated(true);
    window.dispatchEvent(new CustomEvent("jeevan:shatter", { detail: { text } }));
    timerRef.current = setTimeout(() => {
      setShattered(false);
    }, 620);
  };

  if (reduced) {
    return (
      <Tag className={className} style={style}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag
      ref={rootRef as React.RefObject<never>}
      className={`shatter-type ${cursor ? "shatter-type--cracked" : ""} ${
        shattered ? "shatter-type--shattered" : ""
      } ${className}`.trim()}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      title="Hover to crack · Click to shatter"
    >
      <span className="shatter-type__sr">{text}</span>
      <span className="shatter-type__sizer" aria-hidden="true">
        {text}
      </span>

      {SHARDS.map((shard, idx) => {
        let tx = 0;
        let ty = 0;
        let rot = 0;
        let opacity = 1;
        let brightness = 1;

        if (!assembled) {
          tx = shard.entryX;
          ty = shard.entryY;
          rot = shard.entryRot;
          opacity = 0;
        } else if (shattered) {
          tx = shard.burstX;
          ty = shard.burstY;
          rot = shard.burstRot;
          opacity = 0.25;
        } else if (cursor) {
          const dx = shard.cx - cursor.x;
          const dy = shard.cy - cursor.y;
          const dist = Math.hypot(dx, dy);
          const influence = Math.max(0, 1 - dist / 0.55);
          if (influence > 0) {
            const norm = dist || 0.01;
            tx = (dx / norm) * influence * 11;
            ty = (dy / norm) * influence * 9;
            rot = (dx > 0 ? 1 : -1) * influence * 4.5;
            brightness = 1 + influence * 0.18;
          }
        }

        return (
          <span
            key={idx}
            aria-hidden="true"
            className="shatter-type__shard"
            style={{
              clipPath: shard.clip,
              WebkitClipPath: shard.clip,
              transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`,
              opacity,
              filter:
                brightness !== 1
                  ? `brightness(${brightness.toFixed(2)})`
                  : resonated
                    ? "drop-shadow(0.8px 0 0 rgba(239,68,68,0.38)) drop-shadow(-0.8px 0 0 rgba(59,130,246,0.38))"
                    : undefined,
            }}
          >
            {text}
          </span>
        );
      })}
    </Tag>
  );
}
