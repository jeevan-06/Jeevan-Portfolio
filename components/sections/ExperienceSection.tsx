"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { sceneScrub } from "@/lib/scene";
import { getLenis } from "@/lib/lenis";
import { WarpCarousel, type WarpCard } from "@/components/ui/warp-carousel";
import ShatterType from "@/components/ui/ShatterType";
import ClassifiedNote from "@/components/ui/ClassifiedNote";
import { SignalNode } from "@/components/providers/SignalProvider";

const EXPERIENCE_SECRETS: Record<string, string> = {
  indiwebpros: "Named Top Performer across the full-stack cohort for shipping early.",
  webstack: "Designed clean Express + MongoDB schemas with zero N+1 query bottlenecks.",
  gametech: "Optimized asset pipelines and responsive layouts for cross-device play.",
  zintora: "Delivered production UI components under tight startup iteration cycles.",
};
import styles from "./ExperienceSection.module.css";

interface ExperienceEntry {
  id: string;
  shortName: string;
  role: string;
  company: string;
  date: string;
  stack: string[];
  highlights: string[];
  warpCard: WarpCard;
}

const EXPERIENCES: ExperienceEntry[] = [
  {
    id: "01",
    shortName: "Indiwebpros",
    role: "Full Stack Development Intern",
    company: "Indiwebpros",
    date: "Jun 2026 – Aug 2026",
    stack: ["React 18", "Vite", "Tailwind CSS", "Firebase", "Firestore", "Framer Motion"],
    highlights: [
      "Developed a responsive Meesho-inspired e-commerce application with authentication, dynamic product catalog, and checkout workflows.",
      "Integrated Firebase Authentication and Firestore with reusable React components, responsive UI, and animations.",
    ],
    warpCard: {
      title: "Indiwebpros\nFull Stack Intern",
      value: "01",
      unit: "ST",
      footer: "Jun – Aug 2026 · Firebase",
      detail: "slider",
      labels: ["React 18", "Firestore"],
      numeral: ["#3ad2ff", "#8cf6ff"],
      accent: "#7fe8ff",
      glow: "#12b0e8",
      mesh: ["#022852", "#031e3f", "#031934", "#021831", "#021b36", "#022246", "#022345", "#020e1e", "#01040f", "#000416", "#020b31", "#021c57", "#01172f", "#01010c", "#03001d", "#0a0f4c", "#112383", "#0b36af", "#021142", "#050b47", "#0c2e8f", "#165bd4", "#1675fd", "#167bff", "#03288e", "#0438af", "#0d66e7", "#107eec", "#30afff", "#71dcff", "#0356e8", "#0259ec", "#0945b0", "#001a49", "#3f7c9d", "#d4ffff", "#0365ff", "#0256ea", "#052a87", "#00001f", "#1f4c7b", "#9ee7ff"],
    },
  },
  {
    id: "02",
    shortName: "Webstack (WSA)",
    role: "MERN Stack Developer Intern",
    company: "Webstack Academy (WSA)",
    date: "Jun 2026 – Jul 2026",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    highlights: [
      "Developed a full-stack food ordering application with product browsing, cart state, and ordering workflows.",
      "Built responsive React interfaces and integrated Express.js REST APIs with MongoDB for data management.",
    ],
    warpCard: {
      title: "Webstack Academy\nMERN Stack Intern",
      value: "02",
      unit: "ND",
      footer: "Jun – Jul 2026 · MERN",
      detail: "cross",
      labels: ["MongoDB", "API", "UI"],
      numeral: ["#e2a6ff", "#fff6ff"],
      accent: "#d9a8ff",
      glow: "#62bce8",
      mesh: ["#4c2d5f", "#3b2245", "#3e285b", "#33204f", "#381844", "#572571", "#644096", "#4f3688", "#8358f6", "#8d54f3", "#5e20ac", "#6e24b7", "#482e6d", "#261b48", "#825bf6", "#d48cff", "#d07bff", "#b359ff", "#2d1837", "#140a1b", "#2c1d66", "#3a2383", "#693bca", "#8b42ef", "#411c5b", "#300753", "#3b006e", "#500f79", "#7e31c1", "#9541f3", "#44245a", "#3f0c69", "#6f15b9", "#d17cff", "#e2a3ff", "#a668ff", "#4b2f60", "#4d2172", "#6819aa", "#9b48dc", "#965dc9", "#7745c4"],
    },
  },
  {
    id: "03",
    shortName: "Zintora Soft",
    role: "Cyber Security Intern",
    company: "Zintora Soft",
    date: "Jun 2026 – Jul 2026",
    stack: ["Python", "FastAPI", "React.js", "Machine Learning", "Random Forest", "SHAP"],
    highlights: [
      "Developed PhishGuard for phishing URL detection using engineered URL features and a Random Forest classifier.",
      "Built a web-based analysis workflow with FastAPI and SHAP for interpretable prediction results.",
    ],
    warpCard: {
      title: "Zintora Soft\nCyber Security",
      value: "03",
      unit: "RD",
      footer: "Jun – Jul 2026 · ML + SHAP",
      detail: "ring",
      numeral: ["#f4eeb6", "#c4c688"],
      accent: "#f6efc0",
      glow: "#dacbe9",
      mesh: ["#ff623e", "#f57337", "#e49435", "#fba03f", "#ef6b36", "#f14c36", "#f29a3e", "#a0a92e", "#a2ba36", "#fffe65", "#ffd852", "#f2863b", "#a5b12e", "#46821d", "#6a6127", "#b88b44", "#b6bd41", "#c4b838", "#7e9f27", "#3b5a19", "#412c10", "#0d1700", "#255b0c", "#98ad28", "#a5b232", "#3e7c1e", "#002800", "#00300f", "#5b9745", "#c1b833", "#f3983b", "#b3b431", "#6fa31f", "#9bc976", "#edd896", "#fd8c3d", "#ff5f3b", "#ff7d47", "#ffa880", "#ffc1d8", "#ff8d99", "#ff5438"],
    },
  },
  {
    id: "04",
    shortName: "Let's GameTech",
    role: "Full Stack Engineer / Development Intern",
    company: "Let's GameTech",
    date: "Jun 2025 – Jul 2025",
    stack: ["Frontend", "Backend", "REST APIs", "Responsive UI"],
    highlights: [
      "Completed hands-on full-stack development training across frontend, backend, and application workflows.",
      "Built responsive web applications and gained practical experience with frontend–backend integration.",
    ],
    warpCard: {
      title: "Let's GameTech\nFull Stack Dev",
      value: "04",
      unit: "TH",
      footer: "Jun – Jul 2025 · Web Apps",
      detail: "wave",
      numeral: ["#fffdf8", "#e8603f"],
      accent: "#ff6a3d",
      glow: "#6cc0ea",
      mesh: ["#48001c", "#400119", "#41011d", "#4b021e", "#47021a", "#480019", "#7e0036", "#8c0033", "#4b0120", "#10000c", "#1f010b", "#390116", "#e84396", "#ff568c", "#dc433c", "#0e0705", "#090004", "#2f0213", "#ff9fd9", "#ff6f90", "#a53625", "#190d05", "#050002", "#2f0110", "#ff67b5", "#b11348", "#000000", "#11000c", "#3e021b", "#8a0c31", "#e31771", "#5d0027", "#3a0021", "#620030", "#640627", "#dc184a", "#c10b5f", "#920245", "#ab054f", "#910041", "#650226", "#c01240"],
    },
  },
];

const WARP_CARDS: WarpCard[] = EXPERIENCES.map((e) => e.warpCard);

export default function ExperienceSection() {
  const rootEl = useRef<HTMLElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!rootEl.current) return;

    const ctx = gsap.context(() => {
      const tween = gsap.to(rootEl.current, {
        scrollTrigger: {
          ...sceneScrub(rootEl.current!),
          scrub: 1,
          onUpdate: (self) => {
            const p = Math.min(1, self.progress / 0.85);
            const idx = Math.min(
              EXPERIENCES.length - 1,
              Math.floor(p * EXPERIENCES.length)
            );
            setActiveIndex(idx);
          },
        },
      });
      scrollTriggerRef.current = tween.scrollTrigger ?? null;
    }, rootEl);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, []);

  const handleSelect = useCallback((idx: number) => {
    setActiveIndex(idx);
    const st = scrollTriggerRef.current;
    if (!st) return;

    const targetRatio = (idx / EXPERIENCES.length) * 0.85 + 0.04;
    const targetY = st.start + targetRatio * (st.end - st.start);
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(targetY, { duration: 0.85 });
    }
  }, []);

  const active = EXPERIENCES[activeIndex];

  return (
    <section className={styles.viewport} ref={rootEl}>
      <div className={styles.container}>
        {/* ── Left Column: Heading, Active Details & Quick Pills ── */}
        <div className={styles.leftColumn}>
          <div>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              03 / EXPERIENCE
              <SignalNode id="exp-spine" color="purple" label="Timeline Signal" className="ml-1" />
            </div>
            <ShatterType text="Experience" as="h2" className={styles.sectionTitle} />
          </div>

          <div className={styles.detailCard} data-signal-cursor="Timeline">
            <div
              aria-hidden="true"
              className="mb-3 h-[2px] w-full overflow-hidden rounded-full bg-black/10"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-red-500 via-blue-500 to-purple-600 transition-all duration-500 motion-reduce:transition-none"
                style={{ width: `${((activeIndex + 1) / EXPERIENCES.length) * 100}%` }}
              />
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                style={{ display: "flex", flexDirection: "column", gap: "10px" }}
              >
                <div className={styles.detailTop}>
                  <span className={styles.detailCompany}>{active.company}</span>
                  <span className={styles.detailDate}>{active.date}</span>
                </div>

                <h3 className={styles.detailRole}>{active.role}</h3>

                <div className={styles.stackRow}>
                  {active.stack.map((tech) => (
                    <span key={tech} className={styles.stackPill}>
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className={styles.bulletList}>
                  {active.highlights.map((bullet) => (
                    <li key={bullet} className={styles.bulletItem}>
                      {bullet}
                    </li>
                  ))}
                </ul>

                <ClassifiedNote
                  secret={
                    EXPERIENCE_SECRETS[active.id] ??
                    "Shipped production code with clean architecture & team reviews."
                  }
                  label="INTERNSHIP LOG"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className={styles.pillsRow} role="tablist" aria-label="Internships">
            {EXPERIENCES.map((exp, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelect(idx)}
                  className={`${styles.pillBtn} ${
                    isActive ? styles.pillBtnActive : ""
                  }`}
                >
                  {exp.id} · {exp.shortName}
                </button>
              );
            })}
          </div>

          <div className={styles.hint}>
            Drag, click, or scroll to spin the 3D warp carousel
          </div>
        </div>

        {/* ── Right Column: WebGL2 WarpCarousel ─────────────────── */}
        <div className={styles.warpStage}>
          <WarpCarousel
            cards={WARP_CARDS}
            index={activeIndex}
            onIndexChange={setActiveIndex}
            autoplay={true}
            interval={4.2}
            step={1}
            background="#fafafa"
            ariaLabel="Internship experience 3D warp carousel"
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      </div>
    </section>
  );
}
