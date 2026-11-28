"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Send,
  ArrowUp,
  MapPin,
  GraduationCap,
  FileDown,
} from "lucide-react";
import { PERSON } from "@/lib/site";
import styles from "./ConnectSection.module.css";

export default function ConnectSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSON.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${PERSON.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} id="contact" className={styles.section}>
      <div className={styles.backdrop} />

      <div className={styles.container}>
        {/* ── Left Column: Contact Info & Availability ──────────── */}
        <motion.div
          className={styles.leftColumn}
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            PORTFOLIO / 07 · CONNECT
          </div>

          <h2 className={styles.heading}>Let&apos;s build something together.</h2>

          <p className={styles.subtitle}>
            Final-year Cybersecurity Engineering student &amp; Full Stack Developer
            building scalable web applications, AI-powered platforms, and secure
            systems.
          </p>

          <div className={styles.availabilityPill}>
            <span className={styles.statusDot} />
            Open to Full Stack / SDE &amp; Security Roles
          </div>

          <div className={styles.metaGrid}>
            <div className={styles.metaRow}>
              <GraduationCap size={16} className={styles.metaIcon} />
              <span>
                B.E. CSE (Cyber Security) · Sri Venkateswaraa College of Technology
                (2023–2027)
              </span>
            </div>
            <div className={styles.metaRow}>
              <MapPin size={16} className={styles.metaIcon} />
              <span>{PERSON.location}</span>
            </div>
          </div>

          <div className={styles.emailActions}>
            <a href={`mailto:${PERSON.email}`} className={styles.emailBtn}>
              <Mail size={16} />
              {PERSON.email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={styles.copyBtn}
              aria-label="Copy email address"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy Email"}
            </button>
          </div>

          <div className={styles.socialRow}>
            <a
              href="https://github.com/jeevan-06"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              GitHub <ArrowUpRight size={14} />
            </a>
            <a
              href="https://www.linkedin.com/in/jeevankumar04/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <a
              href="/Jeevan_Kumar_Resume.pdf"
              download="Jeevan_Kumar_M_Resume.pdf"
              className={styles.socialLink}
            >
              Resume <FileDown size={14} />
            </a>
          </div>
        </motion.div>

        {/* ── Right Column: Quick Message Form ────────────────── */}
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 36 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
          transition={{ duration: 0.75, ease: "easeOut", delay: 0.12 }}
        >
          <div className={styles.cardHeader}>
            <div className={styles.cardEyebrow}>DIRECT MESSAGE</div>
            <h3 className={styles.cardTitle}>Send a note</h3>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label htmlFor="contact-name" className={styles.fieldLabel}>
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-email" className={styles.fieldLabel}>
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="jane@company.com"
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-message" className={styles.fieldLabel}>
                Message
              </label>
              <textarea
                id="contact-message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or collaboration..."
                className={styles.textarea}
              />
            </div>

            <button type="submit" className={styles.submitBtn}>
              <Send size={16} />
              Send Message
            </button>

            {submitted && (
              <div className={styles.sentNotice}>
                Opening your email client to send directly to{" "}
                <strong>{PERSON.email}</strong>. You can also use the{" "}
                <em>Copy Email</em> button on the left.
              </div>
            )}
          </form>
        </motion.div>
      </div>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className={styles.footer}>
        <span>© 2026 {PERSON.name}</span>

        <div className={styles.footerLinks}>
          <a href="#work" className={styles.footerLink}>
            Work
          </a>
          <a href="#experience" className={styles.footerLink}>
            Experience
          </a>
          <a href="#skills" className={styles.footerLink}>
            Skills
          </a>
          <a href="#achievements" className={styles.footerLink}>
            Achievements
          </a>
          <a href="#certifications" className={styles.footerLink}>
            Certifications
          </a>
          <a href="#hackathons" className={styles.footerLink}>
            Hackathons
          </a>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className={styles.topBtn}
          aria-label="Back to top"
        >
          Back to top <ArrowUp size={13} />
        </button>
      </footer>
    </section>
  );
}
