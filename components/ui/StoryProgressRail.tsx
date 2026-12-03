"use client";

import React, { useEffect, useState } from "react";

interface Chapter {
  id: string;
  num: string;
  label: string;
}

const CHAPTERS: Chapter[] = [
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

export default function StoryProgressRail() {
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState("intro");

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      setScrollPct(pct);

      const probeY = window.scrollY + window.innerHeight * 0.35;
      let current = CHAPTERS[0].id;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= probeY) {
          current = ch.id;
        }
      }
      setActiveId(current);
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

  const activeChapter = CHAPTERS.find((c) => c.id === activeId) ?? CHAPTERS[0];

  return (
    <>
      {/* Razor-thin top continuous progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-black/5"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-red-500 via-purple-600 to-black transition-transform duration-75 motion-reduce:transition-none"
          style={{ transform: `scaleX(${scrollPct.toFixed(4)})` }}
        />
      </div>

      {/* Subtle floating chapter rail on desktop */}
      <nav
        aria-label="Portfolio story chapters"
        className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-start gap-2 rounded-full border border-black/10 bg-white/80 px-2 py-3 text-black shadow-sm backdrop-blur-md xl:flex"
      >
        <span className="px-1 font-mono text-[10px] font-semibold tracking-wider text-black/55">
          {activeChapter.num}
        </span>
        {CHAPTERS.map((ch) => {
          const isCurrent = ch.id === activeId;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              title={`${ch.num} · ${ch.label}`}
              aria-label={`Jump to ${ch.label}`}
              aria-current={isCurrent ? "location" : undefined}
              className="group relative flex items-center justify-center p-1"
            >
              <span
                className={`block rounded-full transition-all duration-300 motion-reduce:transition-none ${
                  isCurrent
                    ? "h-4 w-1.5 bg-gradient-to-b from-red-500 to-purple-600"
                    : "size-1.5 bg-black/25 group-hover:scale-125 group-hover:bg-black/70"
                }`}
              />
              <span className="pointer-events-none absolute left-7 whitespace-nowrap rounded-md border border-black/10 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-black opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                {ch.num} · {ch.label}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
