"use client";

import React, { useState, useEffect, useRef } from "react";
import { Trophy } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { sceneScrub } from "@/lib/scene";
import {
  FerrisWheelGallery,
  type FerrisWheelItem,
} from "@/components/ui/ferris-wheel-gallery";
import ShatterType from "@/components/ui/ShatterType";
import styles from "./AchievementsSection.module.css";

const ACHIEVEMENTS: FerrisWheelItem[] = [
  {
    id: "indiwebpros-top",
    title: "Top Performer",
    discipline: "IndiWebPros",
    year: "2026",
    alt: "IndiWebPros Top Performer official badge",
    src: "/images/achievements/indiwebpros-top.png",
    fit: "contain",
    description:
      "Recognized for outstanding participation, communication, active learning, and consistent performance in the Full Stack Development Internship.",
  },
  {
    id: "gfg-mantri",
    title: "Campus Mantri",
    discipline: "GeeksforGeeks",
    year: "2026",
    alt: "GeeksforGeeks Campus Mantri official program badge",
    src: "/images/achievements/gfg-mantri.png",
    fit: "contain",
    description:
      "Selected for student community engagement, coding mentorship, and technical outreach across campus.",
  },
  {
    id: "gcp-arcade",
    title: "Arcade Facilitator",
    discipline: "Google Cloud",
    year: "2026",
    alt: "Google Cloud The Arcade Facilitator Program official badge",
    src: "/images/achievements/gcp-arcade.jpg",
    fit: "contain",
    description:
      "Selected to facilitate and support Google Cloud learning activities, labs, and developer growth.",
  },
  {
    id: "sih-2025",
    title: "Smart India Hackathon",
    discipline: "MoE & AICTE",
    year: "2025",
    alt: "Smart India Hackathon 2025 official emblem",
    src: "/images/achievements/sih-2025.png",
    fit: "contain",
    description:
      "Participated in a national-level innovation challenge as a team member building civic solutions.",
  },
];

export default function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(sectionRef.current, {
        scrollTrigger: {
          ...sceneScrub(sectionRef.current!),
          scrub: 1,
          onUpdate: (self) => {
            const target = Math.min(
              Math.floor(self.progress * ACHIEVEMENTS.length),
              ACHIEVEMENTS.length - 1
            );
            setActiveIndex((prev) => (prev === target ? prev : target));
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="achievements" className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.titleStack}>
            <div className={styles.pillBadge}>
              <Trophy size={13} aria-hidden="true" />
              05 / RECOGNITIONS &amp; HONORS
            </div>
            <ShatterType text="Achievement Wheel" as="h2" className={styles.heading} />
          </div>
          <span className={styles.headerTag}>4 Milestones · Drag or Scroll</span>
        </header>

        <div className={styles.galleryWrap}>
          <FerrisWheelGallery
            items={ACHIEVEMENTS}
            active={activeIndex}
            onActiveChange={setActiveIndex}
            autoplay={true}
            interval={3400}
            topLabel="HONOR"
            hubLabel="HONORS"
            itemLabel="AWARD"
            aria-label="Achievements Ferris Wheel Gallery"
          />
        </div>
      </div>
    </section>
  );
}
