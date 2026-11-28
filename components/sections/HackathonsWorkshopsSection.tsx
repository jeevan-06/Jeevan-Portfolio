"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Flame,
  Pause,
  Play,
  Sparkles,
  Star,
} from "lucide-react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import styles from "./HackathonsWorkshopsSection.module.css";

type LogoType =
  | "wooble"
  | "google"
  | "hackerrank"
  | "sih"
  | "viksit"
  | "simverse"
  | "k7"
  | "srm"
  | "anna"
  | "outskill";

interface HackathonStory {
  id: string;
  date: string;
  title: string;
  org: string;
  accent: string;
  logo: LogoType;
  image: string;
  tag: string;
  spark: string;
  build: string;
  outcome: string;
  stack: string[];
}

interface WorkshopPass {
  id: string;
  date: string;
  title: string;
  org: string;
  stamp: string;
  stampTone: "gold" | "blue" | "crimson" | "ink";
  logo: LogoType;
  takeaway: string;
  skills: string[];
  badge?: string;
}

const HACKATHON_STORIES: HackathonStory[] = [
  {
    id: "01",
    date: "2025",
    title: "Smart India Hackathon 2025",
    org: "MoE & AICTE",
    accent: "#f97316",
    logo: "sih",
    image: "/images/achievements/sih-2025.jpg",
    tag: "National Challenge",
    spark:
      "Public-sector workflows often suffer from fragmented reporting and slow citizen-to-authority coordination.",
    build:
      "Collaborated as a team member to architect scalable civic tech workflows and structured data pipelines.",
    outcome:
      "Delivered a national-level problem-solving pitch and working civic prototype under strict evaluation criteria.",
    stack: ["System Design", "Civic Tech", "Team Sprint"],
  },
  {
    id: "02",
    date: "2025",
    title: "Simverse Hackathon 2025",
    org: "VIT-AP",
    accent: "#a855f7",
    logo: "simverse",
    image: "/images/hackathons/simverse-2025.jpg",
    tag: "3D Simulation",
    spark:
      "Static 2D dashboards struggle to communicate spatial and real-time interactive simulation states.",
    build:
      "Prototyped interactive 3D simulation scenes paired with responsive web controls for live exploration.",
    outcome:
      "Shipped a real-time 3D web interface demonstrating smooth spatial interaction in a hackathon sprint.",
    stack: ["3D Web", "Interactive UI", "Rapid Prototype"],
  },
  {
    id: "03",
    date: "APR 2026",
    title: "Project Viksit Bharat 2026",
    org: "National Hackathon",
    accent: "#0ea5e9",
    logo: "viksit",
    image: "/images/hackathons/viksit-bharat-2026.jpg",
    tag: "Stage 1 · Civic",
    spark:
      "Reimagining citizen-first digital governance requires clear architecture before writing a single line of scale code.",
    build:
      "Designed an accessible civic architecture and end-to-end digital service blueprint for Stage 1 review.",
    outcome:
      "Successfully completed Stage 1 with a structured citizen-centric digital governance design.",
    stack: ["GovTech", "Architecture", "Ideation"],
  },
  {
    id: "04",
    date: "2026",
    title: "Gemini.exe 2.0",
    org: "Google × Gemini × MLH",
    accent: "#3b82f6",
    logo: "google",
    image: "/images/hackathons/gemini-exe.jpg",
    tag: "Multimodal AI",
    spark:
      "Users need AI tools that understand visual context and natural language together without friction.",
    build:
      "Engineered multimodal AI workflows powered by Google Gemini with fast iterative prompting.",
    outcome:
      "Built and demoed an end-to-end Gemini-powered prototype during the intensive MLH build sprint.",
    stack: ["Google Gemini", "Multimodal AI", "React"],
  },
  {
    id: "05",
    date: "JUN 2026",
    title: "Orchestrate",
    org: "HackerRank",
    accent: "#10b981",
    logo: "hackerrank",
    image: "/images/hackathons/orchestrate-2026.jpg",
    tag: "24H AI Agents",
    spark:
      "Single-prompt LLM calls break down on multi-step tasks that need planning, tool calls, and verification.",
    build:
      "Built and orchestrated autonomous AI agent pipelines capable of chaining tasks under a 24-hour clock.",
    outcome:
      "Shipped a functioning multi-agent orchestration workflow within the 24-hour HackerRank sprint.",
    stack: ["AI Agents", "Tool Orchestration", "24H Sprint"],
  },
  {
    id: "06",
    date: "JUL 2026",
    title: "Queue Cure '26",
    org: "Wooble",
    accent: "#8b5cf6",
    logo: "wooble",
    image: "/images/projects/queue-cure.jpg",
    tag: "Proof of Work",
    spark:
      "Physical service counters and clinics lose hours to blind waiting lines and unpredictable queue congestion.",
    build:
      "Engineered a real-time digital triage and token-tracking system with live counter updates and analytics.",
    outcome:
      "Submitted as a verified proof-of-work solution optimizing wait times and service efficiency.",
    stack: ["Full Stack", "Real-Time Queue", "Proof of Work"],
  },
];

const WORKSHOP_PASSES: WorkshopPass[] = [
  {
    id: "LAB-01",
    date: "JAN 2026",
    title: "Career-Ready Cybersecurity Workshop",
    org: "K7 Academy · UmagineTN 2026",
    stamp: "DISTINCTION",
    stampTone: "gold",
    logo: "k7",
    badge: "Distinction achieved",
    takeaway:
      "Completed an end-to-end applied cybersecurity project workshop covering threat analysis, defensive hardening, and practical assessment — earning Distinction.",
    skills: ["Threat Analysis", "Network Defense", "Security Assessment"],
  },
  {
    id: "LAB-02",
    date: "SEP 2025",
    title: "Secure App Dev with Spring Boot & JWT",
    org: "SRMIST",
    stamp: "JWT VERIFIED",
    stampTone: "blue",
    logo: "srm",
    takeaway:
      "Implemented stateless authentication, role-based access guards, and token lifecycle validation inside layered Spring Boot backend architectures.",
    skills: ["Spring Boot", "JWT Auth", "Backend Security"],
  },
  {
    id: "LAB-03",
    date: "FEB 2025",
    title: "Mobile App Development",
    org: "Kurukshetra '25 · Anna University",
    stamp: "NATIVE UI",
    stampTone: "crimson",
    logo: "anna",
    takeaway:
      "Trained in mobile-first component hierarchies, reactive state flows, and responsive gesture-friendly interface engineering.",
    skills: ["Mobile UI", "Reactive State", "App Workflows"],
  },
  {
    id: "LAB-04",
    date: "JUN 2026",
    title: "Claude & Generative AI Mastermind",
    org: "Outskill",
    stamp: "GENAI LAB",
    stampTone: "ink",
    logo: "outskill",
    takeaway:
      "Deep-dive into structured prompt engineering, reliable tool-use orchestration, and designing production-ready GenAI systems.",
    skills: ["Prompt Engineering", "Tool Orchestration", "GenAI Systems"],
  },
];

function BrandLogo({ type }: { type: LogoType }) {
  switch (type) {
    case "wooble":
      return (
        <svg viewBox="0 0 40 40" width="24" height="24" fill="none">
          <path
            d="M6 12L12.5 28L20 15L27.5 28L34 12"
            stroke="#818CF8"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="33" cy="27" r="2.5" fill="#A78BFA" />
        </svg>
      );
    case "google":
      return (
        <svg viewBox="0 0 40 40" width="22" height="22" fill="none">
          <path
            d="M32.5 20.3c0-.9-.1-1.7-.2-2.5H20v4.8h7.1c-.3 1.6-1.2 3-2.6 3.9v3.2h4.2c2.5-2.3 3.8-5.7 3.8-9.4Z"
            fill="#4285F4"
          />
          <path
            d="M20 33c3.5 0 6.5-1.2 8.7-3.2l-4.2-3.2c-1.2.8-2.7 1.3-4.5 1.3-3.5 0-6.4-2.3-7.5-5.5H8.2v3.3C10.4 30.1 14.9 33 20 33Z"
            fill="#34A853"
          />
          <path
            d="M12.5 22.4c-.3-.8-.4-1.6-.4-2.4s.2-1.6.4-2.4v-3.3H8.2C7.4 16 7 17.9 7 20s.4 4 1.2 5.7l4.3-3.3Z"
            fill="#FBBC05"
          />
          <path
            d="M20 12.1c1.9 0 3.7.7 5 1.9l3.7-3.7C26.5 8.2 23.5 7 20 7c-5.1 0-9.6 2.9-11.8 7.3l4.3 3.3c1.1-3.2 4-5.5 7.5-5.5Z"
            fill="#EA4335"
          />
        </svg>
      );
    case "hackerrank":
      return (
        <svg viewBox="0 0 40 40" width="24" height="24" fill="none">
          <path d="M20 5L33 12.5V27.5L20 35L7 27.5V12.5L20 5Z" fill="#00EA64" />
          <path
            d="M15 13V27M25 13V27M15 20H25"
            stroke="#09090B"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "sih":
      return (
        <svg viewBox="0 0 40 40" width="24" height="24" fill="none">
          <circle cx="20" cy="20" r="13" stroke="#FB923C" strokeWidth="2.5" />
          <path
            d="M14 24L20 11L26 24H14Z"
            fill="#FB923C"
            fillOpacity="0.2"
            stroke="#FB923C"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "viksit":
      return (
        <svg viewBox="0 0 40 40" width="24" height="24" fill="none">
          <circle cx="20" cy="20" r="12" stroke="#38BDF8" strokeWidth="2.4" />
          <circle cx="20" cy="20" r="4" fill="#38BDF8" />
          <path d="M20 8V32M8 20H32" stroke="#38BDF8" strokeWidth="1.6" strokeOpacity="0.5" />
        </svg>
      );
    case "simverse":
      return (
        <svg viewBox="0 0 40 40" width="24" height="24" fill="none">
          <path
            d="M20 7L32 14V26L20 33L8 26V14L20 7Z"
            stroke="#C084FC"
            strokeWidth="2.2"
            fill="#C084FC"
            fillOpacity="0.12"
          />
          <path d="M20 20L32 14M20 20L8 14M20 20V33" stroke="#C084FC" strokeWidth="2" />
        </svg>
      );
    case "k7":
      return (
        <svg viewBox="0 0 40 40" width="24" height="24" fill="none">
          <path
            d="M8 10L16 20L8 30"
            stroke="#18181B"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 10H32L22 30"
            stroke="#F97316"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "srm":
      return (
        <svg viewBox="0 0 40 40" width="24" height="24" fill="none">
          <circle cx="20" cy="20" r="13" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.4" />
          <circle cx="20" cy="20" r="7" stroke="#EAB308" strokeWidth="2" />
          <circle cx="20" cy="20" r="2.5" fill="#1D4ED8" />
        </svg>
      );
    case "anna":
      return (
        <svg viewBox="0 0 40 40" width="22" height="22" fill="none">
          <rect x="9" y="9" width="22" height="22" rx="6" stroke="#B91C1C" strokeWidth="2.4" />
          <path
            d="M15 25L20 14L25 25M17 22H23"
            stroke="#B91C1C"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "outskill":
      return (
        <svg viewBox="0 0 40 40" width="22" height="22" fill="none">
          <path
            d="M20 7C20 14.2 14.2 20 7 20C14.2 20 20 25.8 20 33C20 25.8 25.8 20 33 20C25.8 20 20 14.2 20 7Z"
            fill="#111111"
          />
        </svg>
      );
  }
}

export default function HackathonsWorkshopsSection() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [storyIdx, setStoryIdx] = useState(0);
  const [autoWalk, setAutoWalk] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [openPassId, setOpenPassId] = useState<string>(WORKSHOP_PASSES[0].id);

  const activeStory = HACKATHON_STORIES[storyIdx];
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (!autoWalk || reduced) return;
    const timer = window.setInterval(() => {
      setStoryIdx((prev) => (prev + 1) % HACKATHON_STORIES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoWalk, reduced]);

  useEffect(() => {
    if (!rootRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const passes = rootRef.current!.querySelectorAll("[data-lab-pass='true']");
      if (passes.length) {
        gsap.from(passes, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.09,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-lab-spread='true']",
            start: "top 82%",
            once: true,
          },
        });
      }
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const handleTiltMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 10, ry: nx * 12 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div ref={rootRef} className={styles.wrapper}>
      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 1: HACKATHONS — 24-Hour Build Storyboard
          ═══════════════════════════════════════════════════════════ */}
      <section id="hackathons" className={styles.hackathonsSection}>
        <div className={styles.container}>
          <header className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>
                <Flame size={14} aria-hidden="true" />
                06 / HACKATHONS · 24-HOUR BUILD STORYBOARD
              </span>
              <h2 className={styles.heading}>
                Six Sprints.
                <span className={styles.headingMuted}> Every Build Has a Story.</span>
              </h2>
            </div>

            <div className={styles.storyControls}>
              <button
                type="button"
                onClick={() => setAutoWalk((v) => !v)}
                className={styles.walkBtn}
                aria-pressed={autoWalk}
              >
                {autoWalk ? (
                  <Pause size={13} aria-hidden="true" />
                ) : (
                  <Play size={13} aria-hidden="true" />
                )}
                {autoWalk ? "Pause Journey" : "Play Journey"}
              </button>
              <button
                type="button"
                aria-label="Previous hackathon story"
                onClick={() => {
                  setAutoWalk(false);
                  setStoryIdx(
                    (prev) => (prev - 1 + HACKATHON_STORIES.length) % HACKATHON_STORIES.length
                  );
                }}
                className={styles.navCircle}
              >
                <ArrowLeft size={15} />
              </button>
              <button
                type="button"
                aria-label="Next hackathon story"
                onClick={() => {
                  setAutoWalk(false);
                  setStoryIdx((prev) => (prev + 1) % HACKATHON_STORIES.length);
                }}
                className={styles.navCircleDark}
              >
                <ArrowRight size={15} />
              </button>
            </div>
          </header>

          {/* Chronological Story Track */}
          <div className={styles.storyTrack} role="tablist" aria-label="Hackathon chapters">
            <div
              className={styles.storyTrackFill}
              style={{
                width: `${((storyIdx + 1) / HACKATHON_STORIES.length) * 100}%`,
                backgroundColor: activeStory.accent,
              }}
            />
            {HACKATHON_STORIES.map((item, idx) => {
              const isActive = idx === storyIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setAutoWalk(false);
                    setStoryIdx(idx);
                  }}
                  className={`${styles.trackNode} ${isActive ? styles.trackNodeActive : ""}`}
                  style={{ "--node-accent": item.accent } as React.CSSProperties}
                >
                  <span className={styles.trackDot} />
                  <span className={styles.trackYear}>{item.date}</span>
                  <span className={styles.trackName}>{item.title}</span>
                </button>
              );
            })}
          </div>

          {/* Two-Panel Story Stage */}
          <div
            className={styles.storyStage}
            style={{ "--story-accent": activeStory.accent } as React.CSSProperties}
          >
            <div className={styles.storyLeft}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStory.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={styles.narrativeCol}
                >
                  <div className={styles.narrativeTop}>
                    <span className={styles.chapterNum}>
                      CHAPTER {activeStory.id} / 0{HACKATHON_STORIES.length}
                    </span>
                    <span className={styles.chapterOrg}>
                      {activeStory.org} · {activeStory.date}
                    </span>
                  </div>

                  <h3 className={styles.narrativeTitle}>{activeStory.title}</h3>

                  <div className={styles.beatsTimeline}>
                    <motion.div
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: 0.04, ease: "easeOut" }}
                      className={styles.beatCard}
                    >
                      <span className={styles.beatLabel}>01 · THE SPARK</span>
                      <p className={styles.beatText}>{activeStory.spark}</p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: 0.12, ease: "easeOut" }}
                      className={styles.beatCard}
                    >
                      <span className={styles.beatLabel}>02 · THE BUILD</span>
                      <p className={styles.beatText}>{activeStory.build}</p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: 0.2, ease: "easeOut" }}
                      className={styles.beatCard}
                    >
                      <span className={styles.beatLabel}>03 · THE OUTCOME</span>
                      <p className={styles.beatText}>{activeStory.outcome}</p>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: 3D Pointer-Tilt Visual Stage + Motion Graphics HUD */}
            <div
              className={styles.schematicWrap}
              onPointerMove={handleTiltMove}
              onPointerLeave={resetTilt}
            >
              <div
                className={styles.schematicCard}
                style={{
                  transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >
                <div className={styles.schematicHeader}>
                  <div className={styles.schematicBrand}>
                    <BrandLogo type={activeStory.logo} />
                    <span>{activeStory.tag}</span>
                  </div>
                  <span className={styles.schematicLive}>
                    <span className={styles.schematicDot} />
                    STORY {activeStory.id}
                  </span>
                </div>

                <div className={styles.visualFrame}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStory.image}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className={styles.visualImgWrap}
                    >
                      <Image
                        src={activeStory.image}
                        alt={activeStory.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        style={{ objectFit: "cover" }}
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Animated Motion Graphics HUD Overlay */}
                  <div className={styles.hudOverlay} aria-hidden="true">
                    <div className={styles.hudCornerTL} />
                    <div className={styles.hudCornerBR} />
                    {!reduced && <div className={styles.hudScanBeam} />}
                    <svg viewBox="0 0 80 80" className={styles.hudOrbital}>
                      <circle
                        cx="40"
                        cy="40"
                        r="32"
                        fill="none"
                        stroke={activeStory.accent}
                        strokeWidth="1.2"
                        strokeDasharray="6 8"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r="20"
                        fill="none"
                        stroke="#ffffff"
                        strokeOpacity="0.4"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>
                </div>

                <div className={styles.schematicStack}>
                  {activeStory.stack.map((tech) => (
                    <span key={tech} className={styles.schematicPill}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 2: WORKSHOPS — Engineering Passport & Lab Notebook
          ═══════════════════════════════════════════════════════════ */}
      <section id="workshops" className={styles.workshopsSection}>
        <div className={styles.container}>
          <header className={styles.passportHeader}>
            <div>
              <span className={styles.eyebrowLight}>
                <BookOpen size={14} aria-hidden="true" />
                07 / WORKSHOPS · ENGINEERING PASSPORT
              </span>
              <h2 className={styles.heading}>
                Lab Notebook &amp;
                <span className={styles.headingMuted}> Field Stamps.</span>
              </h2>
            </div>

            <div className={styles.passportBadge}>
              <Compass size={15} aria-hidden="true" />
              <span>0{WORKSHOP_PASSES.length} Verified Labs · Click any pass for field notes</span>
            </div>
          </header>

          <div className={styles.labSpread} data-lab-spread="true">
            {WORKSHOP_PASSES.map((pass) => {
              const isOpen = pass.id === openPassId;
              return (
                <article
                  key={pass.id}
                  data-lab-pass="true"
                  className={`${styles.labPass} ${isOpen ? styles.labPassOpen : ""}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenPassId(pass.id)}
                    className={styles.labPassBtn}
                    aria-expanded={isOpen}
                  >
                    <div className={styles.passTop}>
                      <div className={styles.passMetaLeft}>
                        <span className={styles.passSerial}>{pass.id}</span>
                        <span className={styles.passDate}>{pass.date}</span>
                      </div>
                      <motion.span
                        key={`${pass.id}-${isOpen ? "open" : "closed"}`}
                        initial={isOpen ? { scale: 1.35, rotate: -14, opacity: 0.7 } : false}
                        animate={{ scale: 1, rotate: -5, opacity: 1 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className={`${styles.inkStamp} ${
                          pass.stampTone === "gold"
                            ? styles.stampGold
                            : pass.stampTone === "blue"
                              ? styles.stampBlue
                              : pass.stampTone === "crimson"
                                ? styles.stampCrimson
                                : styles.stampInk
                        }`}
                      >
                        {pass.stamp}
                      </motion.span>
                    </div>

                    <div className={styles.passMain}>
                      <div className={styles.passLogo}>
                        <BrandLogo type={pass.logo} />
                      </div>
                      <div className={styles.passTitleBlock}>
                        <h3 className={styles.passTitle}>{pass.title}</h3>
                        <span className={styles.passOrg}>{pass.org}</span>
                      </div>
                    </div>

                    {pass.badge && (
                      <div className={styles.distinctionRow}>
                        <Star size={12} fill="currentColor" aria-hidden="true" />
                        <span>{pass.badge}</span>
                      </div>
                    )}
                  </button>

                  <div className={styles.perforation} aria-hidden="true" />

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className={styles.fieldNoteWrap}
                      >
                        <div className={styles.fieldNote}>
                          <span className={styles.fieldNoteLabel}>
                            <Sparkles size={11} aria-hidden="true" />
                            FIELD NOTE
                          </span>
                          <p className={styles.fieldNoteText}>{pass.takeaway}</p>
                          <div className={styles.skillPills}>
                            {pass.skills.map((skill) => (
                              <span key={skill} className={styles.skillPill}>
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className={styles.passCollapsedHint}>
                        <span>Open field note →</span>
                      </div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
