"use client";

import React, { useRef, useState } from "react";
import FuzzyCritterFooter, {
  type CritterShape,
  type FooterColumn,
} from "@/components/ui/fuzzy-critter-footer";
import { PERSON } from "@/lib/site";

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Portfolio",
    links: [
      { label: "Projects", href: "#work" },
      { label: "Experience", href: "#experience" },
      { label: "Skills", href: "#skills" },
      { label: "Achievements", href: "#achievements" },
    ],
  },
  {
    title: "Credentials",
    links: [
      { label: "Certifications", href: "#certifications" },
      { label: "Hackathons", href: "#hackathons" },
      { label: "Workshops", href: "#workshops" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "GitHub", href: "https://github.com/jeevan-06" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/jeevankumar04/" },
      { label: "Credly", href: "https://www.credly.com/users/jeevankumar-m.5fbe9e1b" },
      { label: "Email", href: `mailto:${PERSON.email}` },
    ],
  },
];

const PARTNER_LOGOS = [
  {
    name: "GitHub",
    href: "https://github.com/jeevan-06",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.27 5.68.42.36.79 1.07.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    name: "Gemini",
    href: "https://gemini.google.com",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path
          d="M12 2C12 7.5 7.5 12 2 12C7.5 12 12 16.5 12 22C12 16.5 16.5 12 22 12C16.5 12 12 7.5 12 2Z"
          fill="#2563EB"
        />
      </svg>
    ),
  },
  {
    name: "GeeksforGeeks",
    href: "https://www.geeksforgeeks.org",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path
          d="M10.5 8.5A3.5 3.5 0 1 0 10.5 15.5H8V12.5H11M18.5 8.5A3.5 3.5 0 1 0 18.5 15.5H16V12.5H19"
          stroke="#16A34A"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "IBM",
    href: "https://www.credly.com/users/jeevankumar-m.5fbe9e1b",
    icon: (
      <svg viewBox="0 0 36 16" width="26" height="14" fill="currentColor" aria-hidden="true">
        <rect x="0" y="1" width="9" height="2" />
        <rect x="0" y="5" width="9" height="2" />
        <rect x="0" y="9" width="9" height="2" />
        <rect x="0" y="13" width="9" height="2" />
        <rect x="12" y="1" width="10" height="2" />
        <rect x="12" y="5" width="10" height="2" />
        <rect x="12" y="9" width="10" height="2" />
        <rect x="12" y="13" width="10" height="2" />
        <rect x="25" y="1" width="11" height="2" />
        <rect x="25" y="5" width="11" height="2" />
        <rect x="25" y="9" width="11" height="2" />
        <rect x="25" y="13" width="11" height="2" />
      </svg>
    ),
  },
  {
    name: "Amazon",
    href: "https://coursera.org/verify/ABCDEPG123456",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path
          d="M4 14.5C8.5 18 15.5 18 20 14.5"
          stroke="#F59E0B"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M17.5 13.5L20.5 14.5L19 17.5"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Microsoft",
    href: "https://learn.microsoft.com",
    icon: (
      <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
        <rect x="1" y="1" width="8" height="8" fill="#F25022" />
        <rect x="11" y="1" width="8" height="8" fill="#7FBA00" />
        <rect x="1" y="11" width="8" height="8" fill="#00A4EF" />
        <rect x="11" y="11" width="8" height="8" fill="#FFB900" />
      </svg>
    ),
  },
];

export default function PortfolioFooter() {
  const [zeroGravity, setZeroGravity] = useState(false);
  const clickedCritters = useRef(new Set<CritterShape>());

  const triggerZeroGravity = () => {
    setZeroGravity(true);
    window.setTimeout(() => {
      setZeroGravity(false);
      clickedCritters.current.clear();
    }, 2200);
  };

  const handleCritterClick = (shape: CritterShape) => {
    clickedCritters.current.add(shape);
    if (clickedCritters.current.size >= 3 && !zeroGravity) {
      triggerZeroGravity();
    }
  };

  return (
    <div
      style={
        {
          "--background": "#ffffff",
          "--foreground": "#111111",
          "--muted-foreground": "#52525b",
          "--border": "#e4e4e7",
          "--primary": "#111111",
          "--color-background": "#ffffff",
          "--color-foreground": "#111111",
          "--color-muted-foreground": "#52525b",
          "--color-border": "#e4e4e7",
          "--color-primary": "#111111",
          backgroundColor: "#ffffff",
          color: "#111111",
          position: "relative",
          zIndex: 10,
        } as React.CSSProperties
      }
    >
      <FuzzyCritterFooter
        wordmark="Jeevan Kumar"
        name={PERSON.name}
        tagline="Full Stack Developer & Cybersecurity Engineering student crafting intelligent web experiences."
        columns={FOOTER_COLUMNS}
        legal={[
          { label: "Back to Top", href: "#home" },
          { label: "Contact", href: "#contact" },
        ]}
        copyright={`© 2026 ${PERSON.name}`}
        dropLabel={zeroGravity ? "Zero-G Active!" : "Drop them again"}
        gravity={zeroGravity ? -240 : 1900}
        onCritterClick={handleCritterClick}
        extraContent={
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
              Ecosystems, Credentials &amp; Platforms
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {PARTNER_LOGOS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-semibold text-zinc-800 transition hover:border-zinc-900 hover:bg-white"
                >
                  {item.icon}
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
          </div>
        }
      />
    </div>
  );
}
