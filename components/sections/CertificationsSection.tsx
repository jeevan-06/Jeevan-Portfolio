"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Award, Eye, ShieldCheck } from "lucide-react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import FlexCarousel, { type FlexCarouselItem } from "@/components/ui/FlexCarousel";
import { type CertificationItem } from "./CertificationCard";
import CertificatePreviewModal from "./CertificatePreviewModal";
import styles from "./CertificationsSection.module.css";

const CREDLY_PROFILE_URL = "https://www.credly.com/users/jeevankumar-m.5fbe9e1b";

const CERTIFICATES: CertificationItem[] = [
  {
    id: "cert-01",
    number: "01",
    title: "Full-Stack Web Development",
    issuer: "Coursera / Amazon",
    issueDate: "May 30, 2025",
    category: "Full-Stack",
    image: "/images/certifications/coursera-amazon-fullstack.jpg",
    verifyUrl: "https://coursera.org/verify/ABCDEPG123456",
    credentialId: "ABCDEPG123456",
  },
  {
    id: "cert-02",
    number: "02",
    title: "Python Programming (Basic)",
    issuer: "HackerRank",
    issueDate: "Jun 16, 2025",
    category: "Programming",
    image: "/images/certifications/hackerrank-python.jpg",
    verifyUrl: "https://www.hackerrank.com/certificates/9fb203d3b8eb",
    credentialId: "9FB203D3B8EB",
  },
  {
    id: "cert-03",
    number: "03",
    title: "AI Fluency Framework & Foundations",
    issuer: "Anthropic",
    issueDate: "2026",
    category: "AI Fluency",
    image: "/images/certifications/anthropic-ai-fluency.png",
    verifyUrl: CREDLY_PROFILE_URL,
  },
  {
    id: "cert-04",
    number: "04",
    title: "Python for Data Science, AI & Development",
    issuer: "IBM · Coursera",
    issueDate: "Jul 30, 2025",
    category: "Data Science & AI",
    image: "/images/certifications/ibm-python-ai.jpg",
    verifyUrl: "https://coursera.org/verify/DMK68JZ8B3K9",
    credentialId: "DMK68JZ8B3K9",
  },
  {
    id: "cert-05",
    number: "05",
    title: "Building AI Agents with Snowflake",
    issuer: "GeeksforGeeks",
    issueDate: "2026",
    category: "AI Agents",
    image: "/images/certifications/gfg-snowflake.jpg",
    verifyUrl:
      "https://media.geeksforgeeks.org/courses/certificates/8128d1f66f9d521f8785c8afe796295b.pdf",
  },
  {
    id: "cert-06",
    number: "06",
    title: "Certified WiFi Pentesting 101",
    issuer: "Cappriciosec University",
    issueDate: "Aug 28, 2025",
    category: "Cybersecurity",
    image: "/images/certifications/cappriciosec-wifi.jpg",
    verifyUrl: "https://university.cappriciosec.com",
    credentialId: "67a3c63f19fc96d2916e",
  },
];

const BADGES: CertificationItem[] = [
  {
    id: "badge-01",
    number: "01",
    title: "MongoDB Schema Design Patterns and Anti-patterns",
    issuer: "MongoDB",
    issueDate: "Jun 26, 2026",
    category: "Databases",
    image: "/images/certifications/badge-mongodb-schema.png",
    isBadge: true,
    verifyUrl: CREDLY_PROFILE_URL,
  },
  {
    id: "badge-02",
    number: "02",
    title: "Building AI-Powered Search with MongoDB Vector Search",
    issuer: "MongoDB",
    issueDate: "Jul 1, 2026",
    category: "AI & Search",
    image: "/images/certifications/badge-mongodb-vector.png",
    isBadge: true,
    verifyUrl: CREDLY_PROFILE_URL,
  },
  {
    id: "badge-03",
    number: "03",
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    issueDate: "Nov 14, 2024",
    category: "Artificial Intelligence",
    image: "/images/certifications/badge-ibm-ai.png",
    isBadge: true,
    verifyUrl: CREDLY_PROFILE_URL,
  },
  {
    id: "badge-04",
    number: "04",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    issueDate: "Feb 8, 2025",
    category: "Cybersecurity",
    image: "/images/certifications/badge-cisco-cyber.png",
    isBadge: true,
    verifyUrl: CREDLY_PROFILE_URL,
  },
  {
    id: "badge-05",
    number: "05",
    title: "Introduction to Critical Infrastructure Protection (ICIP)",
    issuer: "OPSWAT",
    issueDate: "Expires Jun 2027",
    category: "Infrastructure Security",
    image: "/images/certifications/badge-opswat-icip.png",
    isBadge: true,
    verifyUrl: CREDLY_PROFILE_URL,
  },
];

export default function CertificationsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  const carouselItems = useMemo<FlexCarouselItem[]>(
    () =>
      CERTIFICATES.map((cert) => ({
        src: cert.image || "/images/certifications/coursera-amazon-fullstack.jpg",
        alt: `${cert.title} certificate by ${cert.issuer}`,
        title: cert.title,
        subtitle: `${cert.issuer} · ${cert.issueDate}`,
      })),
    []
  );

  const activeCert = CERTIFICATES[activeIdx] ?? CERTIFICATES[0];

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const triggerConfig = {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
      };

      if (headingRef.current) {
        gsap.from(headingRef.current, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: triggerConfig,
        });
      }

      if (underlineRef.current) {
        gsap.from(underlineRef.current, {
          scaleX: 0,
          duration: 0.7,
          delay: 0.12,
          ease: "power3.out",
          scrollTrigger: triggerConfig,
        });
      }

      if (subtitleRef.current) {
        gsap.from(subtitleRef.current, {
          y: 16,
          opacity: 0,
          duration: 0.65,
          delay: 0.16,
          ease: "power2.out",
          scrollTrigger: triggerConfig,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="certifications" className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>CERTIFICATIONS / VERIFIED LEARNING</span>
          <h2 ref={headingRef} className={styles.heading}>
            Knowledge Earned. Skills Verified.
          </h2>
          <div ref={underlineRef} className={styles.headingUnderline} aria-hidden="true" />
          <p ref={subtitleRef} className={styles.subtitle}>
            Explore verified course certificates in the liquid-lens carousel above, and
            browse Credly &amp; security badges gliding below.
          </p>
        </header>

        {/* ── Certificates Only: FlexCarousel ────────────────────── */}
        <div className={styles.carouselStage}>
          <FlexCarousel
            items={carouselItems}
            preset="liquid"
            intro="rise"
            cardHeight={0.54}
            gap={18}
            radius={14}
            squeeze={0.2}
            autoplay
            interval={3.2}
            captureWheel={false}
            focusOnClick
            captions
            onChange={(idx) => setActiveIdx(idx)}
          />
        </div>

        <div className={styles.activeBar}>
          <div className={styles.activeMeta}>
            <span className={styles.activeBadge}>
              <ShieldCheck size={14} aria-hidden="true" />
              {activeCert.number} / {String(CERTIFICATES.length).padStart(2, "0")} ·{" "}
              {activeCert.category}
            </span>
            <h3 className={styles.activeTitle}>{activeCert.title}</h3>
            <p className={styles.activeSub}>
              {activeCert.issuer} · {activeCert.issueDate}
              {activeCert.credentialId ? ` · ID: ${activeCert.credentialId}` : ""}
            </p>
          </div>

          <div className={styles.activeActions}>
            <button
              type="button"
              onClick={() => setSelectedCert(activeCert)}
              className={styles.inspectBtn}
            >
              <Eye size={15} aria-hidden="true" />
              Inspect Certificate
            </button>
            {activeCert.verifyUrl && (
              <a
                href={activeCert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.verifyBtn}
              >
                Verify <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* ── Moving Digital Badges Marquee ──────────────────────── */}
        <div className={styles.badgesBlock}>
          <div className={styles.badgesHeader}>
            <span className={styles.badgesEyebrow}>
              <Award size={14} aria-hidden="true" />
              VERIFIED DIGITAL &amp; SECURITY BADGES
            </span>
            <a
              href={CREDLY_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.credlyLink}
            >
              Explore Credly <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.marqueeViewport} aria-label="Moving verified digital badges">
            <div className={styles.marqueeTrack}>
              {[...BADGES, ...BADGES].map((badge, idx) => (
                <button
                  key={`${badge.id}-${idx}`}
                  type="button"
                  onClick={() => setSelectedCert(badge)}
                  className={styles.badgeCard}
                  aria-label={`Inspect ${badge.title} badge by ${badge.issuer}`}
                >
                  <div className={styles.badgeThumb}>
                    {badge.image && (
                      <Image
                        src={badge.image}
                        alt={badge.title}
                        fill
                        sizes="110px"
                        style={{ objectFit: "contain", padding: "6px" }}
                      />
                    )}
                  </div>
                  <div className={styles.badgeInfo}>
                    <span className={styles.badgeIssuer}>{badge.issuer}</span>
                    <h4 className={styles.badgeTitle}>{badge.title}</h4>
                    <span className={styles.badgeDate}>{badge.issueDate}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CertificatePreviewModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
