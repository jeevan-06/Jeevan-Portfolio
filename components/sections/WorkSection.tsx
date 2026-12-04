"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Layers, X } from "lucide-react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { sceneScrub } from "@/lib/scene";
import ShatterType from "@/components/ui/ShatterType";
import ColourWash, { type WashSlide } from "@/components/ui/colour-wash";
import { SignalNode } from "@/components/providers/SignalProvider";
import styles from "./WorkSection.module.css";

const PROJECT_WASH_META: { word: string; colour: string; ink: string }[] = [
  { word: "FORENSIQ", colour: "#ffffff", ink: "#111111" },
  { word: "PHISHGUARD", colour: "#faf8ff", ink: "#111111" },
  { word: "ROASTER", colour: "#fff8f8", ink: "#111111" },
  { word: "VIBECODE", colour: "#fafafa", ink: "#111111" },
  { word: "AIRSHARE", colour: "#f6faff", ink: "#111111" },
  { word: "QUEUECURE", colour: "#f6fbf9", ink: "#111111" },
];

interface ProjectItem {
  number: string;
  shortLabel: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  github: string;
  image: string;
  uiImage: string;
  details: string[];
  metrics: string[];
}

const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    shortLabel: "ForensIQ",
    title: "FORENSIQ",
    category: "AI · Computer Vision · Forensics",
    description:
      "AI-powered forensic face enhancement and 3D reconstruction system with YOLOv8 & FAISS matching.",
    stack: ["Python", "FastAPI", "React", "YOLOv8", "PyTorch", "FAISS"],
    github: "https://github.com/jeevan-06/Forensic-IQ",
    image: "/images/projects/ui-forensiq.jpg",
    uiImage: "/images/projects/forensiq.jpg",
    metrics: ["94.6% Avg Accuracy", "7-Step Investigation Pipeline", "3D Suspect View"],
    details: [
      "Detects low-resolution faces in CCTV/video frames with YOLOv8 and restores clarity using deep learning face enhancement.",
      "Extracts facial geometry embeddings for fast vector similarity search via FAISS and generates a 3D wireframe reconstruction.",
      "Includes case management, analytics dashboard, and automated forensic investigation report export.",
    ],
  },
  {
    number: "02",
    shortLabel: "PhishGuard",
    title: "PHISHGUARD",
    category: "Cyber Security · Machine Learning",
    description:
      "ML-powered phishing domain detection and security analysis platform with SHAP explainability.",
    stack: ["Python", "FastAPI", "React", "Random Forest", "SHAP"],
    github: "https://github.com/jeevan-06/Phish-Guard",
    image: "/images/projects/ui-phishguard.jpg",
    uiImage: "/images/projects/phishguard.jpg",
    metrics: ["98.7% Model Accuracy", "52 Engineered Features", "1,000 Bulk URL Scan"],
    details: [
      "Analyzes suspicious URLs, .eml email attachments, and bulk CSV lists up to 1,000 domains in a single upload.",
      "Combines a 52-feature Random Forest classifier with VirusTotal integration and SHAP explainability for transparent threat verdicts.",
      "Provides real-time risk scoring (0–100) and live ML model health telemetry.",
    ],
  },
  {
    number: "03",
    shortLabel: "Link Roaster",
    title: "LINK ROASTER AI",
    category: "GenAI · React · Gemini",
    description:
      "AI-powered website roasting and battle platform generating trust scores and verdicts via Gemini.",
    stack: ["React", "Node.js", "Vite", "Gemini AI", "Supabase"],
    github: "https://github.com/jeevan-06/link-roaster",
    image: "/images/projects/ui-link-roaster.jpg",
    uiImage: "/images/projects/link-roaster.jpg",
    metrics: ["Trust Score Audit", "Dark-Pattern Red Flags", "Head-to-Head Battle"],
    details: [
      "Audits any submitted URL to surface manipulative UX patterns, guilt-tripping copy, and trust scores.",
      "Supports selectable roast personas (Funny, Brutal, Technical) powered by Google Gemini and persisted in Supabase.",
      "Includes a live Global Feed and side-by-side Website Battle mode.",
    ],
  },
  {
    number: "04",
    shortLabel: "Vibe Coding",
    title: "VIBE CODING STUDIO",
    category: "AI · Design to Code",
    description:
      "Design-to-code playground converting screenshots, wireframes, and prompts into interactive React apps.",
    stack: ["React", "Vite", "Tailwind CSS", "Gemini AI"],
    github: "https://github.com/jeevan-06/vibe-coding-studio",
    image: "/images/projects/ui-vibe-coding.jpg",
    uiImage: "/images/projects/vibe-coding.jpg",
    metrics: ["Screenshot to React", "Live Code Editor", "Built-in AI Assistant"],
    details: [
      "Transforms UI screenshots, wireframes, and text prompts into structured React + Tailwind CSS components.",
      "Features an interactive file explorer, syntax-highlighted TypeScript/JSX editor, and an inline AI Assistant for refactoring.",
      "Built for rapid prototyping with instant code generation and preview workflows.",
    ],
  },
  {
    number: "05",
    shortLabel: "AirShare AI",
    title: "AIRSHARE AI",
    category: "Computer Vision · Gesture",
    description:
      "Gesture-driven AI file transfer system using real-time computer vision and hand tracking.",
    stack: ["Python", "MediaPipe", "OpenCV", "Computer Vision"],
    github: "https://github.com/jeevan-06/Airshare-ai",
    image: "/images/projects/ui-airshare.jpg",
    uiImage: "/images/projects/airshare.jpg",
    metrics: ["21-Point Hand Landmarks", "Touchless Send/Receive", "Transfer History"],
    details: [
      "Uses MediaPipe and OpenCV to recognize live hand gestures (Open Palm / Grab) for touchless cross-device file sharing.",
      "Tracks transfer progress in real time with drag-and-drop Quick Transfer and recent transfer logs.",
      "Built with Python computer vision pipelines paired with a clean responsive web interface.",
    ],
  },
  {
    number: "06",
    shortLabel: "Queue Cure",
    title: "QUEUE CURE '26",
    category: "Hackathon · Full Stack",
    description:
      "Digital queue management solution reducing waiting times with live tokens and service analytics.",
    stack: ["React", "Spring Boot", "PostgreSQL", "Docker"],
    github: "https://github.com/jeevan-06/Queue-Cure-27",
    image: "/images/projects/ui-queue-cure.jpg",
    uiImage: "/images/projects/queue-cure.jpg",
    metrics: ["Live Token Triage", "Multi-Dept Filtering", "Wait-Time Analytics"],
    details: [
      "Manages clinic and service counter queues with live token callouts (Now Serving P001) and redirection rooms.",
      "Filters patients across departments (General Medicine, Dental Care, ENT, Pediatrics) with estimated wait-time charts.",
      "Containerized full-stack architecture using React, Spring Boot, PostgreSQL, and Docker.",
    ],
  },
];

export default function WorkSection() {
  const rootEl = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const washSlides = useMemo<WashSlide[]>(
    () =>
      PROJECTS.map((project, idx) => {
        const meta = PROJECT_WASH_META[idx] ?? PROJECT_WASH_META[0];
        return {
          src: project.image,
          alt: `${project.title} showcase`,
          word: meta.word,
          title: `${project.number} · ${project.title}`,
          caption: project.description,
          colour: meta.colour,
          ink: meta.ink,
        };
      }),
    [],
  );

  useEffect(() => {
    if (!rootEl.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        ...sceneScrub(rootEl.current!),
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(
            PROJECTS.length - 1,
            Math.round(self.progress * (PROJECTS.length - 1)),
          );
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });
    }, rootEl);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootEl} className="relative h-svh w-full overflow-hidden">
      <ColourWash
        slides={washSlides}
        interval={0}
        duration={0.65}
        activeIndex={activeIndex}
        onIndexChange={setActiveIndex}
        headerOverlay={
          <div className="flex flex-wrap items-start justify-between gap-4 px-[5vw] pt-16 sm:pt-20">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-black/65">
                <span className="size-1.5 rounded-full bg-black" />
                02 / SELECTED WORK
                <SignalNode id="work-lens" color="blue" label="Project Signal" className="ml-1" />
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-black sm:text-3xl">
                <ShatterType text="Featured Projects" as="span" />
              </h2>
            </div>

            <nav
              aria-label="Project quick navigation"
              className="pointer-events-auto flex flex-wrap items-center gap-1.5"
            >
              {PROJECTS.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={project.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-current={isActive ? "true" : undefined}
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition-all ${
                      isActive
                        ? "border-black bg-black text-white shadow-sm"
                        : "border-black/15 bg-white/80 text-black/75 hover:border-black/40 hover:text-black"
                    }`}
                  >
                    {project.number} · {project.shortLabel}
                  </button>
                );
              })}
            </nav>
          </div>
        }
        renderActions={(idx) => {
          const project = PROJECTS[idx] ?? PROJECTS[0];
          return (
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                data-signal-cursor="Inspect"
                className="inline-flex items-center gap-1.5 rounded-full bg-black px-4 py-2 text-xs font-semibold text-white shadow-sm transition-transform hover:-translate-y-px hover:bg-black/85"
              >
                <Layers size={14} aria-hidden="true" />
                More Details &amp; UI Preview
              </button>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-black/25 bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:border-black hover:bg-black/5"
              >
                View on GitHub <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          );
        }}
      />
      {/* ── Project More Details & UI Screenshot Modal ─────────── */}
      {selectedProject && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} details`}
          onClick={() => setSelectedProject(null)}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalTop}>
              <div>
                <span className={styles.modalCategory}>
                  {selectedProject.number} · {selectedProject.category}
                </span>
                <h3 className={styles.modalTitle}>{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className={styles.modalClose}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <div className={styles.modalUiWrap}>
              <Image
                src={selectedProject.image}
                alt={`${selectedProject.title} live interface screenshot`}
                fill
                sizes="(max-width: 900px) 92vw, 820px"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div className={styles.modalMetrics}>
              {selectedProject.metrics.map((metric) => (
                <span key={metric} className={styles.modalMetricPill}>
                  {metric}
                </span>
              ))}
            </div>

            <ul className={styles.modalDetailsList}>
              {selectedProject.details.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>

            <div className={styles.modalFooter}>
              <div className={styles.stackRow}>
                {selectedProject.stack.map((tech) => (
                  <span key={tech} className={styles.stackPill}>
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.githubLink}
              >
                View on GitHub <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
