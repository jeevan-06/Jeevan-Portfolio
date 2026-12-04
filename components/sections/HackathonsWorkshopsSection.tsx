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
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import GlassCube, {
  GLASS_CUBE_PALETTES,
  type GlassCubePalette,
} from "@/components/ui/glass-cube";
import ShatterType from "@/components/ui/ShatterType";
import { SignalNode } from "@/components/providers/SignalProvider";
import styles from "./HackathonsWorkshopsSection.module.css";

const SPRINT_PALETTES: GlassCubePalette[] = [
  "fire",
  "violet",
  "blue",
  "aurora",
  "ocean",
  "sunset",
];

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

interface WorkshopPhoto {
  src: string;
  alt: string;
  label: string;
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
  photos?: WorkshopPhoto[];
}

const HACKATHON_STORIES: HackathonStory[] = [
  {
    id: "01",
    date: "2025",
    title: "Smart India Hackathon 2025",
    org: "MoE & AICTE",
    accent: "#f97316",
    logo: "sih",
    image: "/images/hackathons/sih-2025.jpg",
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
    image: "/images/hackathons/simverse-2025.png",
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
    date: "JAN 9, 2026",
    title: "Career-Ready Cybersecurity Workshop",
    org: "K7 Academy · UmagineTN 2026",
    stamp: "DISTINCTION",
    stampTone: "gold",
    logo: "k7",
    badge: "Distinction achieved",
    takeaway:
      "Completed an end-to-end applied cybersecurity project workshop covering threat analysis, defensive hardening, and practical assessment — earning Distinction.",
    skills: ["Threat Analysis", "Network Defense", "Security Assessment"],
    photos: [
      {
        src: "/images/workshops/k7-certificate.jpg",
        alt: "K7 Academy Certificate of Assessment for achieving Distinction at UmagineTN 2026",
        label: "Distinction Certificate",
      },
      {
        src: "/images/workshops/k7-session.jpg",
        alt: "Live K7 Academy Cybersecurity Workshop session at UmagineTN 2026",
        label: "UmagineTN 2026 Session",
      },
    ],
  },
  {
    id: "LAB-02",
    date: "SEP 1–3, 2025",
    title: "Secure App Dev with Spring Boot & JWT",
    org: "SRMIST · Kattankulathur",
    stamp: "JWT VERIFIED",
    stampTone: "blue",
    logo: "srm",
    takeaway:
      "Implemented stateless authentication, role-based access guards, and token lifecycle validation inside layered Spring Boot backend architectures.",
    skills: ["Spring Boot", "JWT Auth", "Backend Security"],
    photos: [
      {
        src: "/images/workshops/srmist-certificate.jpg",
        alt: "SRMIST Certificate of Participation for Mastering Secure Application Development with Spring Boot and JWT Tokens",
        label: "Participation Certificate",
      },
      {
        src: "/images/workshops/srmist-session.jpg",
        alt: "Live workshop session at SRM Institute of Science and Technology",
        label: "SRMIST Lab Session",
      },
    ],
  },
  {
    id: "LAB-03",
    date: "FEB 22–23, 2025",
    title: "Mobile App Development",
    org: "Kurukshetra '25 · CEG, Anna University",
    stamp: "NATIVE UI",
    stampTone: "crimson",
    logo: "anna",
    takeaway:
      "Trained in mobile-first component hierarchies, reactive state flows, and responsive gesture-friendly interface engineering.",
    skills: ["Mobile UI", "Reactive State", "App Workflows"],
    photos: [
      {
        src: "/images/workshops/kurukshetra-certificate.jpg",
        alt: "Kurukshetra '25 Certificate of Participation for Mobile App Development at CEG Anna University",
        label: "Participation Certificate",
      },
      {
        src: "/images/workshops/kurukshetra-group.jpg",
        alt: "Mobile App Development workshop cohort at College of Engineering Guindy, Anna University",
        label: "Workshop Cohort",
      },
    ],
  },
  {
    id: "LAB-04",
    date: "JUN 29, 2026",
    title: "Claude & Generative AI Mastermind",
    org: "Outskill",
    stamp: "GENAI LAB",
    stampTone: "ink",
    logo: "outskill",
    takeaway:
      "Deep-dive into structured prompt engineering, reliable tool-use orchestration, and designing production-ready GenAI systems.",
    skills: ["Prompt Engineering", "Tool Orchestration", "GenAI Systems"],
    photos: [
      {
        src: "/images/workshops/outskill-certificate.jpg",
        alt: "Outskill Certificate of Completion for Claude and Gen AI Mastermind",
        label: "Completion Certificate",
      },
      {
        src: "/images/workshops/outskill-session.jpg",
        alt: "Live coding session during the Claude and Gen AI Mastermind workshop",
        label: "Live Workshop Session",
      },
    ],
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
  const [activeWorkshopIdx, setActiveWorkshopIdx] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<WorkshopPhoto | null>(null);

  const activeStory = HACKATHON_STORIES[storyIdx] ?? HACKATHON_STORIES[0];
  const activeWorkshop = WORKSHOP_PASSES[activeWorkshopIdx];
  const activePalette = SPRINT_PALETTES[storyIdx % SPRINT_PALETTES.length] ?? "fire";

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

  return (
    <div ref={rootRef} className={styles.wrapper}>
      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 1: HACKATHONS — 3D Circular Carousel + Story Strip
          ═══════════════════════════════════════════════════════════ */}
      <section id="hackathons" className={styles.hackathonsSection}>
        <div className={styles.container}>
          <header className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>
                <Flame size={14} aria-hidden="true" />
                06 / HACKATHONS · 3D GLASS CUBE SHOWCASE
              </span>
              <h2 className={styles.heading}>
                <ShatterType text="Six Sprints." as="span" />{" "}
                <span className={styles.headingMuted}>
                  <ShatterType text="Every Build Has a Story." as="span" />
                </span>
              </h2>
            </div>

            <div className={styles.passportBadge}>
              <Compass size={15} aria-hidden="true" />
              <span>Drag the 3D Glass Cube · Switch sprints below · {HACKATHON_STORIES.length} Sprints</span>
            </div>
          </header>

          {/* Side-by-Side: Left 3D GlassCube + Right Synced Sprint Details & Visual */}
          <div className={styles.hackathonSplit}>
            <div
              data-signal-cursor="Rotate"
              className="relative min-h-[420px] overflow-hidden rounded-2xl border border-zinc-200 bg-[#d8d8dc] lg:min-h-[540px]"
            >
              <GlassCube
                palette={activePalette}
                theme="light"
                wheelZoom={false}
                className="h-full min-h-[420px] lg:min-h-[540px]"
              />

              <div
                role="group"
                aria-label="Select hackathon sprint"
                className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/90 bg-white/90 px-2.5 py-1.5 text-black shadow-lg backdrop-blur-md"
              >
                <button
                  type="button"
                  onClick={() =>
                    setStoryIdx(
                      (prev) => (prev - 1 + HACKATHON_STORIES.length) % HACKATHON_STORIES.length
                    )
                  }
                  aria-label="Previous sprint"
                  className="grid size-6 place-items-center rounded-full text-black/70 transition-colors hover:bg-black/10 hover:text-black"
                >
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                </button>

                {HACKATHON_STORIES.map((story, idx) => {
                  const p = SPRINT_PALETTES[idx % SPRINT_PALETTES.length] ?? "fire";
                  const isActive = idx === storyIdx;
                  return (
                    <button
                      key={story.id}
                      type="button"
                      title={`${story.id} · ${story.title}`}
                      aria-label={`Sprint ${story.id}: ${story.title}`}
                      aria-pressed={isActive}
                      onClick={() => setStoryIdx(idx)}
                      className={`size-5 rounded-full transition-transform ${
                        isActive
                          ? "scale-110 ring-2 ring-black ring-offset-2 ring-offset-white"
                          : "opacity-80 hover:scale-110 hover:opacity-100"
                      }`}
                      style={{
                        background: `linear-gradient(0deg, ${GLASS_CUBE_PALETTES[p].light.join(", ")})`,
                      }}
                    />
                  );
                })}

                <button
                  type="button"
                  onClick={() => setStoryIdx((prev) => (prev + 1) % HACKATHON_STORIES.length)}
                  aria-label="Next sprint"
                  className="grid size-6 place-items-center rounded-full text-black/70 transition-colors hover:bg-black/10 hover:text-black"
                >
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>

                <span className="pl-1 pr-1 font-mono text-[11px] font-semibold tabular-nums text-black/75">
                  {activeStory.id} / 0{HACKATHON_STORIES.length}
                </span>
              </div>
            </div>

            <div
              className={styles.storyStrip}
              style={{ "--story-accent": activeStory.accent } as React.CSSProperties}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStory.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className={styles.storyStripInner}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
                    <Image
                      src={activeStory.image}
                      alt={`${activeStory.title} — ${activeStory.org}`}
                      fill
                      sizes="(max-width: 900px) 92vw, 560px"
                      className="object-cover"
                    />
                  </div>

                  <div className={styles.storyStripTop}>
                    <div className={styles.storyStripBrand}>
                      <div className={styles.passLogo}>
                        <BrandLogo type={activeStory.logo} />
                      </div>
                      <div>
                        <span className={styles.chapterNum}>
                          SPRINT {activeStory.id} · {activeStory.org} · {activeStory.date}
                        </span>
                        <h3 className={styles.storyStripTitle}>{activeStory.title}</h3>
                      </div>
                    </div>
                  </div>

                  <div className={styles.storyBeatsCol}>
                    <div className={styles.beatCard}>
                      <span className={styles.beatLabel}>01 · THE SPARK</span>
                      <p className={styles.beatText}>{activeStory.spark}</p>
                    </div>
                    <div className={styles.beatCard}>
                      <span className={styles.beatLabel}>02 · THE BUILD</span>
                      <p className={styles.beatText}>{activeStory.build}</p>
                    </div>
                    <div className={styles.beatCard}>
                      <span className={styles.beatLabel}>03 · THE OUTCOME</span>
                      <p className={styles.beatText}>{activeStory.outcome}</p>
                    </div>
                  </div>

                  <div className={styles.schematicStack}>
                    {activeStory.stack.map((tech) => (
                      <span key={tech} className={styles.skillPill}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CHAPTER 2: WORKSHOPS — Interactive Split Lab Gallery
          ═══════════════════════════════════════════════════════════ */}
      <section id="workshops" className={styles.workshopsSection}>
        <div className={styles.container}>
          <header className={styles.passportHeader}>
            <div>
              <span className={styles.eyebrowLight}>
                <BookOpen size={14} aria-hidden="true" />
                07 / WORKSHOPS · LABS &amp; MASTERMINDS
                <SignalNode id="workshop-stamp" color="rose" label="Workshop Signal" className="ml-1" />
              </span>
              <h2 className={styles.heading}>
                <ShatterType text="Hands-On Labs &" as="span" />{" "}
                <span className={styles.headingMuted}>
                  <ShatterType text="Verified Workshops." as="span" />
                </span>
              </h2>
            </div>

            <div className={styles.passportBadge}>
              <Compass size={15} aria-hidden="true" />
              <span>
                0{activeWorkshopIdx + 1} / 0{WORKSHOP_PASSES.length} · Click any photo to
                zoom
              </span>
            </div>
          </header>

          <div className={styles.workshopSplit} data-lab-spread="true" data-signal-cursor="Album">
            {/* Left Rail: 4 Interactive Workshop Selectors */}
            <div className={styles.workshopRail} role="tablist" aria-label="Workshops">
              {WORKSHOP_PASSES.map((pass, idx) => {
                const isSelected = idx === activeWorkshopIdx;
                return (
                  <button
                    key={pass.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    data-lab-pass="true"
                    onClick={() => setActiveWorkshopIdx(idx)}
                    className={`${styles.railCard} ${
                      isSelected ? styles.railCardActive : ""
                    }`}
                  >
                    <div className={styles.railTop}>
                      <span className={styles.railIndex}>0{idx + 1}</span>
                      <span className={styles.railDate}>{pass.date}</span>
                    </div>

                    <div className={styles.railMain}>
                      <div className={styles.passLogo}>
                        <BrandLogo type={pass.logo} />
                      </div>
                      <div className={styles.railText}>
                        <h3 className={styles.railTitle}>{pass.title}</h3>
                        <span className={styles.railOrg}>{pass.org}</span>
                      </div>
                    </div>

                    {pass.badge && (
                      <div className={styles.distinctionRow}>
                        <Star size={11} fill="currentColor" aria-hidden="true" />
                        <span>{pass.badge}</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Stage: Visual Spotlight + Certificate & Live Session Photos */}
            <div className={styles.workshopSpotlight}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWorkshop.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className={styles.spotlightInner}
                >
                  <div className={styles.spotlightHead}>
                    <div>
                      <span className={styles.spotlightMeta}>
                        {activeWorkshop.id} · {activeWorkshop.org} · {activeWorkshop.date}
                      </span>
                      <h3 className={styles.spotlightTitle}>{activeWorkshop.title}</h3>
                    </div>

                    <motion.span
                      initial={{ scale: 1.28, rotate: -12, opacity: 0.7 }}
                      animate={{ scale: 1, rotate: -4, opacity: 1 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className={`${styles.inkStamp} ${
                        activeWorkshop.stampTone === "gold"
                          ? styles.stampGold
                          : activeWorkshop.stampTone === "blue"
                            ? styles.stampBlue
                            : activeWorkshop.stampTone === "crimson"
                              ? styles.stampCrimson
                              : styles.stampInk
                      }`}
                    >
                      {activeWorkshop.stamp}
                    </motion.span>
                  </div>

                  {activeWorkshop.photos && activeWorkshop.photos.length > 0 && (
                    <div className={styles.spotlightGallery}>
                      {activeWorkshop.photos.map((photo, pIdx) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setLightboxPhoto(photo)}
                          className={`${styles.spotlightPhotoBtn} ${
                            pIdx === 0 ? styles.spotlightPhotoPrimary : ""
                          }`}
                          aria-label={`Zoom ${photo.label}`}
                        >
                          <div className={styles.spotlightPhotoWrap}>
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              sizes="(max-width: 1024px) 90vw, 420px"
                              style={{ objectFit: "cover" }}
                            />
                          </div>
                          <span className={styles.spotlightPhotoTag}>
                            <Sparkles size={11} aria-hidden="true" />
                            {photo.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  <p className={styles.spotlightDesc}>{activeWorkshop.takeaway}</p>

                  <div className={styles.spotlightFoot}>
                    <div className={styles.skillPills}>
                      {activeWorkshop.skills.map((skill) => (
                        <span key={skill} className={styles.skillPill}>
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className={styles.spotlightNav}>
                      <button
                        type="button"
                        aria-label="Previous workshop"
                        onClick={() =>
                          setActiveWorkshopIdx(
                            (prev) =>
                              (prev - 1 + WORKSHOP_PASSES.length) %
                              WORKSHOP_PASSES.length
                          )
                        }
                        className={styles.navCircle}
                      >
                        <ArrowLeft size={14} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next workshop"
                        onClick={() =>
                          setActiveWorkshopIdx(
                            (prev) => (prev + 1) % WORKSHOP_PASSES.length
                          )
                        }
                        className={styles.navCircleDark}
                      >
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {lightboxPhoto && (
        <div
          className={styles.lightboxBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.label}
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              className={styles.lightboxClose}
              aria-label="Close image preview"
            >
              <X size={18} />
            </button>
            <div className={styles.lightboxImgWrap}>
              <Image
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                fill
                sizes="90vw"
                style={{ objectFit: "contain" }}
              />
            </div>
            <p className={styles.lightboxCaption}>{lightboxPhoto.label}</p>
          </div>
        </div>
      )}
    </div>
  );
}
