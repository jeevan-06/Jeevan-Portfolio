"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PERSON } from "@/lib/site";
import ShatterType from "@/components/ui/ShatterType";
import { ImageTile } from "@/components/ui/auth-section-2";

const CREDLY_URL = "https://www.credly.com/users/jeevankumar-m.5fbe9e1b";

interface ShowcaseSlide {
  src: string;
  alt: string;
  command: string;
  prompt: string;
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    src: "/images/projects/forensiq.jpg",
    alt: "ForensIQ — Multimodal Deepfake & Media Forensics",
    command: "/forensiq",
    prompt:
      "Multimodal deepfake & media forensics engine combining spatial frequency analysis, temporal frame consistency, and explainable confidence heatmaps.",
  },
  {
    src: "/images/projects/phishguard.jpg",
    alt: "PhishGuard — Real-Time Phishing & URL Threat Analyzer",
    command: "/phishguard",
    prompt:
      "Real-time phishing & threat intelligence scanner inspecting DOM anomalies, SSL chain trust, and lexical URL risk signals in milliseconds.",
  },
  {
    src: "/images/projects/airshare.jpg",
    alt: "Airshare AI — Gesture-Driven Spatial File Transfer",
    command: "/airshare",
    prompt:
      "Computer-vision spatial transfer system using MediaPipe hand landmarks and WebRTC peer channels for zero-touch cross-device sharing.",
  },
  {
    src: "/images/hackathons/orchestrate-2026.jpg",
    alt: "Orchestrate — Multi-Agent AI Pipeline",
    command: "/orchestrate",
    prompt:
      "Autonomous multi-agent orchestration workflow built in a 24-hour HackerRank sprint for planning, tool execution, and verification.",
  },
];

interface InquiryPreset {
  id: string;
  label: string;
  template: string;
}

const INQUIRY_PRESETS: InquiryPreset[] = [
  {
    id: "sde",
    label: "Full Stack / SDE Role",
    template:
      "Hi Jeevan, we'd love to discuss a Full Stack / Software Engineering opportunity with you.",
  },
  {
    id: "security",
    label: "Cybersecurity Role",
    template:
      "Hi Jeevan, we're reaching out regarding a Cybersecurity Engineering / AppSec role.",
  },
  {
    id: "ai",
    label: "AI / ML Collaboration",
    template:
      "Hi Jeevan, interested in collaborating on an AI / Computer Vision / GenAI build.",
  },
  {
    id: "general",
    label: "Freelance / Say Hi",
    template: "Hi Jeevan, I'd like to connect about a project or idea.",
  },
];

function formatIST() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "IST";
  }
}

export default function ConnectSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [istTime, setIstTime] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [activePreset, setActivePreset] = useState<string>("sde");
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState(INQUIRY_PRESETS[0].template);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % SHOWCASE_SLIDES.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const update = () => setIstTime(formatIST());
    const rafId = window.requestAnimationFrame(update);
    const interval = window.setInterval(update, 30000);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(interval);
    };
  }, []);

  const handleSelectPreset = (preset: InquiryPreset) => {
    setActivePreset(preset.id);
    setMessage(preset.template);
    setSubmitted(false);
    setSendError(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSON.email}`;
    }
  };

  const handleCopyFullMessage = async () => {
    const formatted = `To: ${PERSON.email}\nFrom: ${name.trim()} (${senderEmail.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      /* ignore clipboard denial */
    }
  };

  const mailtoHref = `mailto:${PERSON.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name.trim() || "Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\nMessage:\n${message.trim()}`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setSendError("Please enter your name (at least 2 characters).");
      return;
    }
    if (!trimmedEmail) {
      setSendError("Please enter your email address.");
      return;
    }
    if (trimmedMessage.length < 5) {
      setSendError("Please enter a short message (at least 5 characters).");
      return;
    }

    setSending(true);
    setSubmitted(false);
    setSendError(null);

    const selectedPresetLabel =
      INQUIRY_PRESETS.find((preset) => preset.id === activePreset)?.label ?? "Portfolio Inquiry";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "c7227e6a-06f0-4b22-b9fb-b738be029acd",
          subject: `[Portfolio · ${selectedPresetLabel}] New message from ${trimmedName}`,
          from_name: "Jeevan Portfolio",
          name: trimmedName,
          email: trimmedEmail,
          replyto: trimmedEmail,
          message: `Category: ${selectedPresetLabel}\n\n${trimmedMessage}`,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        setSendError(data.message || "Could not send message directly right now.");
      } else {
        setSubmitted(true);
        setName("");
        setSenderEmail("");
        setActivePreset("sde");
        setMessage(INQUIRY_PRESETS[0].template);
      }
    } catch {
      setSendError("Network error while sending message.");
    } finally {
      setSending(false);
    }
  };

  const activeSlide = SHOWCASE_SLIDES[activeIndex] ?? SHOWCASE_SLIDES[0];

  return (
    <section
      id="contact"
      className="relative z-[9] border-t border-zinc-200 bg-white px-4 py-10 text-black antialiased [font-synthesis:none] sm:px-6 sm:py-14"
    >
      <div className="mx-auto grid max-w-[1320px] items-stretch gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        {/* ── Left Dark Showcase Panel (Inspired by AuthSectionTwo) ── */}
        <div className="flex justify-center overflow-hidden rounded-2xl bg-black px-6 py-8 text-white sm:px-8 lg:py-9">
          <div className="flex w-full max-w-[480px] flex-col items-center">
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-white">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs">
                <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                Available for 2026–2027 Roles
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white/60">
                <Clock className="size-3.5" aria-hidden="true" />
                {istTime || "IST"} · Chennai
              </span>
            </div>

            <div className="relative mt-5 grid w-full grid-cols-[1.55fr_1fr] gap-2 rounded-md">
              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-12 bg-gradient-to-b from-black/80 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-black/80 to-transparent" />
              <ImageTile
                src={SHOWCASE_SLIDES[0].src}
                alt={SHOWCASE_SLIDES[0].alt}
                active={activeIndex === 0}
                className="row-span-2 h-[190px]"
              />
              <ImageTile
                src={SHOWCASE_SLIDES[1].src}
                alt={SHOWCASE_SLIDES[1].alt}
                active={activeIndex === 1}
                className="h-[91px]"
              />
              <ImageTile
                src={SHOWCASE_SLIDES[3].src}
                alt={SHOWCASE_SLIDES[3].alt}
                active={activeIndex === 3}
                className="h-[91px]"
              />
              <ImageTile
                src={SHOWCASE_SLIDES[2].src}
                alt={SHOWCASE_SLIDES[2].alt}
                active={activeIndex === 2}
                className="col-span-2 h-[96px]"
              />
            </div>

            <div className="mt-4 w-full rounded-[10px] border border-dashed border-white/20 bg-white/[0.03] px-4 py-3">
              <div className="flex items-end gap-3">
                <p className="line-clamp-3 flex-1 text-xs leading-4 text-white/60">
                  <span className="font-mono font-semibold text-white">
                    {activeSlide.command}
                  </span>{" "}
                  {activeSlide.prompt}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((current) => (current + 1) % SHOWCASE_SLIDES.length)
                  }
                  aria-label="Next build highlight"
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30"
                >
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </div>

            <p className="mt-5 max-w-[310px] text-center text-lg font-medium leading-snug tracking-tight text-white">
              Engineering intelligent full-stack &amp; cybersecurity systems
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-white/50">
              <MapPin className="size-3.5" aria-hidden="true" />
              SRMIST · B.Tech CSE (Cybersecurity)
            </p>

            <div className="mt-auto flex gap-2 pt-5">
              {SHOWCASE_SLIDES.map((slide, index) => (
                <button
                  key={slide.command}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={
                    activeIndex === index
                      ? "h-1 w-10 rounded-full bg-white transition-all"
                      : "h-1 w-4 rounded-full bg-white/35 transition-all hover:bg-white/55"
                  }
                  aria-label={`Show ${slide.command}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── Right White Contact Form Panel ───────────────────────── */}
        <div className="flex items-center justify-center bg-white px-4 py-6 sm:px-8 lg:px-10 lg:py-8">
          <div className="mx-auto w-full max-w-[520px]">
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                <Sparkles className="size-3.5" aria-hidden="true" />
                08 / CONTACT · LET&apos;S BUILD
              </span>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-black sm:text-5xl">
                <ShatterType text="Let's Connect." as="span" />
              </h2>
              <div
                aria-hidden="true"
                className="mx-auto mt-2.5 h-[2px] w-24 rounded-full bg-gradient-to-r from-red-500 via-blue-500 to-purple-600 lg:mx-0"
              />
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Reach out for Full Stack SDE, Cybersecurity Engineering, or AI/ML collaborations.
              </p>
            </div>

            {/* Quick Social / Copy Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex h-10 items-center justify-center gap-2 rounded-[8px] border border-black/20 bg-white px-3 text-xs font-medium text-black transition-colors hover:border-black hover:bg-black/[0.03]"
              >
                {copied ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
                <span>{copied ? "Copied!" : "Copy Email"}</span>
              </button>
              <a
                href="https://www.linkedin.com/in/jeevankumar04/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center justify-center gap-2 rounded-[8px] border border-black/20 bg-white px-3 text-xs font-medium text-black transition-colors hover:border-black hover:bg-black/[0.03]"
              >
                <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/jeevan-06"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center justify-center gap-2 rounded-[8px] border border-black/20 bg-white px-3 text-xs font-medium text-black transition-colors hover:border-black hover:bg-black/[0.03]"
              >
                <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.27 5.68.42.36.79 1.07.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
                <span>GitHub</span>
              </a>
              <a
                href={CREDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center justify-center gap-2 rounded-[8px] border border-black/20 bg-white px-3 text-xs font-medium text-black transition-colors hover:border-black hover:bg-black/[0.03]"
              >
                <ShieldCheck className="size-3.5" />
                <span>Credly</span>
              </a>
            </div>

            <div className="my-6 flex items-center gap-4 text-xs uppercase tracking-wider text-black/50">
              <div className="h-px flex-1 bg-black/15" />
              or send a direct brief
              <div className="h-px flex-1 bg-black/15" />
            </div>

            {/* Inquiry Presets */}
            <div className="mb-5 flex flex-wrap gap-2">
              {INQUIRY_PRESETS.map((preset) => {
                const isSelected = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                      isSelected
                        ? "border-black bg-black text-white"
                        : "border-black/20 bg-white text-black/75 hover:border-black hover:text-black"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex h-11 items-center justify-between gap-3 rounded-[8px] border border-black/20 bg-white px-3.5 text-sm focus-within:border-black">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Alex Rivera"
                    aria-label="Your Name"
                    className="min-w-0 flex-1 bg-transparent text-black outline-none placeholder:text-black/35"
                  />
                  <span className="shrink-0 text-xs font-medium text-black/70">Name</span>
                </label>

                <label className="flex h-11 items-center justify-between gap-3 rounded-[8px] border border-black/20 bg-white px-3.5 text-sm focus-within:border-black">
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="alex@company.com"
                    aria-label="Your Email"
                    className="min-w-0 flex-1 bg-transparent text-black outline-none placeholder:text-black/35"
                  />
                  <span className="shrink-0 text-xs font-medium text-black/70">Email</span>
                </label>
              </div>

              <div className="rounded-[8px] border border-black/20 bg-white p-3.5 focus-within:border-black">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-xs font-medium text-black/70">Message</span>
                  <span className="font-mono text-[11px] text-black/40">{PERSON.email}</span>
                </div>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  aria-label="Message"
                  className="w-full resize-none bg-transparent text-sm leading-relaxed text-black outline-none placeholder:text-black/35"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-[10px] border border-black bg-black text-base font-medium text-white transition-colors hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {sending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Sending to {PERSON.email}...
                  </>
                ) : (
                  <>
                    <Send className="size-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>

              {submitted && (
                <div className="flex items-center gap-2.5 rounded-[10px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-950">
                  <Check className="size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span className="font-medium">
                    Message sent! Jeevan will receive it directly at {PERSON.email}.
                  </span>
                </div>
              )}

              {sendError && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-950">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <AlertCircle className="size-4 shrink-0 text-amber-600" aria-hidden="true" />
                    {sendError}
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1 rounded-md bg-black px-2.5 py-1.5 font-medium text-white hover:bg-black/85"
                    >
                      <Mail className="size-3" />
                      Open Mail
                      <ArrowUpRight className="size-3" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyFullMessage}
                      className="inline-flex items-center gap-1 rounded-md border border-black/20 bg-white px-2.5 py-1.5 font-medium text-black hover:bg-zinc-100"
                    >
                      {copiedMsg ? <Check className="size-3 text-emerald-600" /> : <Copy className="size-3" />}
                      {copiedMsg ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
