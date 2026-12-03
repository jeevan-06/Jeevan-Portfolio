"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { ArrowUpRight, Layers, X } from "lucide-react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { sceneScrub } from "@/lib/scene";
import { getLenis } from "@/lib/lenis";
import ShatterType from "@/components/ui/ShatterType";
import ClassifiedNote from "@/components/ui/ClassifiedNote";
import { SignalNode } from "@/components/providers/SignalProvider";

const PROJECT_SECRETS: Record<string, string> = {
  "01": "98% enhancement quality score · 95.8% 3D face reconstruction confidence.",
  "02": "8 req/min IP rate limiter · 6 typed error guards · split Vercel + Railway.",
  "03": "MediaPipe 21-point hand landmarks over peer WebRTC data channels.",
  "04": "Zero-touch digital token queue designed under strict 24h sprint clock.",
  "05": "Sub-50ms lexical URL + SSL chain scoring before page render.",
  "06": "Built to turn natural-language intent into live multi-file scaffolds.",
};
import styles from "./WorkSection.module.css";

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
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!rootEl.current || !trackRef.current) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1001px)", () => {
        const track = trackRef.current!;
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            ...sceneScrub(rootEl.current!),
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setProgress(self.progress);
              const idx = Math.min(
                PROJECTS.length - 1,
                Math.round(self.progress * (PROJECTS.length - 1))
              );
              setActiveIndex(idx);
            },
          },
        });

        scrollTriggerRef.current = tween.scrollTrigger ?? null;
      });
    }, rootEl);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, []);

  const jumpToProject = useCallback((idx: number) => {
    setActiveIndex(idx);
    const st = scrollTriggerRef.current;
    if (!st) return;

    const targetY =
      st.start + (idx / (PROJECTS.length - 1)) * (st.end - st.start);
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 0.9 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }, []);

  return (
    <section className={styles.wrap} ref={rootEl}>
      {/* ── Top Header Bar ────────────────────────────────────── */}
      <div className={styles.topBar}>
        <div>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            02 / SELECTED WORK
            <SignalNode id="work-lens" color="blue" label="Project Signal" className="ml-1" />
          </div>
          <ShatterType text="Featured Projects" as="h2" className={styles.sectionHeading} />
        </div>

        <div className={styles.counterBox}>
          <span className={styles.counterText}>
            {String(activeIndex + 1).padStart(2, "0")}{" "}
            <span className={styles.counterMuted}>
              / {String(PROJECTS.length).padStart(2, "0")}
            </span>
          </span>
          <div className={styles.progressTrack} aria-hidden="true">
            <div
              className={styles.progressFill}
              style={{
                width: `${Math.max(12, Math.round(progress * 100))}%`,
                background: "linear-gradient(90deg, #ef4444, #3b82f6, #9333ea)",
              }}
            />
          </div>
        </div>
      </div>

      {/* ── Horizontal Keynote Stage ──────────────────────────── */}
      <div className={styles.stage}>
        <div className={styles.track} ref={trackRef}>
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={project.number}
                data-signal-cursor="Inspect"
                className={`${styles.card} ${isActive ? styles.cardActive : ""}`}
              >
                <div className={styles.visualWrap}>
                  <Image
                    src={project.image}
                    alt={`${project.title} showcase`}
                    fill
                    sizes="(max-width: 1000px) 92vw, 700px"
                    className={styles.visualImg}
                    priority={idx < 2}
                  />
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.cardHeader}>
                    <div className={styles.cardTitleGroup}>
                      <span className={styles.cardNumber}>{project.number}</span>
                      <h3 className={styles.cardTitle}>{project.title}</h3>
                    </div>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.githubLink}
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      View on GitHub{" "}
                      <ArrowUpRight size={14} className={styles.arrowIcon} />
                    </a>
                  </div>

                  <p className={styles.cardDesc}>{project.description}</p>

                  <div className={styles.stackRow}>
                    {project.stack.map((tech) => (
                      <span key={tech} className={styles.stackPill}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  {PROJECT_SECRETS[project.number] && (
                    <ClassifiedNote
                      secret={PROJECT_SECRETS[project.number]}
                      label="FIELD TELEMETRY"
                    />
                  )}

                  <div className={styles.cardActionsRow}>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className={styles.detailsBtn}
                    >
                      <Layers size={14} aria-hidden="true" />
                      More Details &amp; UI Preview
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* ── Bottom Interactive Project Dock ───────────────────── */}
      <div className={styles.dockWrap}>
        <nav className={styles.dock} aria-label="Project quick navigation">
          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.number}
                type="button"
                onClick={() => jumpToProject(idx)}
                className={`${styles.dockBtn} ${
                  isActive ? styles.dockBtnActive : ""
                }`}
                aria-current={isActive ? "true" : undefined}
              >
                <span>{project.number}</span>
                <span>{project.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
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
