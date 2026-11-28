"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { sceneScrub } from "@/lib/scene";
import { getLenis } from "@/lib/lenis";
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
    image: "/images/projects/forensiq.jpg",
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
    image: "/images/projects/phishguard.jpg",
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
    image: "/images/projects/link-roaster.jpg",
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
    image: "/images/projects/vibe-coding.jpg",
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
    image: "/images/projects/airshare.jpg",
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
    image: "/images/projects/queue-cure.jpg",
  },
];

export default function WorkSection() {
  const rootEl = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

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
    <section className={styles.wrap} id="work" ref={rootEl}>
      {/* ── Top Header Bar ────────────────────────────────────── */}
      <div className={styles.topBar}>
        <div>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            02 / SELECTED WORK
          </div>
          <h2 className={styles.sectionHeading}>Featured Projects</h2>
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
    </section>
  );
}
