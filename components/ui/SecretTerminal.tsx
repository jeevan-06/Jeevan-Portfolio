"use client";

import React, { useEffect, useRef, useState } from "react";
import { Terminal, X } from "lucide-react";

interface TerminalEntry {
  id: number;
  cmd?: string;
  lines: string[];
  tone?: "default" | "accent" | "muted";
}

const WELCOME_ENTRIES: TerminalEntry[] = [
  {
    id: 0,
    lines: [
      "jeevan@portfolio:~$ session initialized",
      "Type `help` to explore commands, `secret` for a hidden note, or `exit` to close.",
    ],
    tone: "muted",
  },
];

export default function SecretTerminal() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalEntry[]>(WELCOME_ENTRIES);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(1);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
        return;
      }

      if (!isTyping && e.key === "`") {
        e.preventDefault();
        setOpen((prev) => !prev);
        return;
      }

      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const id = window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => window.cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory(WELCOME_ENTRIES);
      return;
    }

    if (cmd === "exit" || cmd === "quit") {
      setOpen(false);
      return;
    }

    let lines: string[] = [];
    let tone: TerminalEntry["tone"] = "default";

    switch (cmd) {
      case "help":
        lines = [
          "Available commands:",
          "  whoami      — About Jeevan Kumar M",
          "  projects    — Highlighted builds & jump to #work",
          "  skills      — Core engineering & security stack",
          "  hackathons  — Sprint highlights & jump to #hackathons",
          "  secret      — Unlock hidden developer note",
          "  contact     — Jump to contact section",
          "  clear / exit",
        ];
        break;
      case "whoami":
        lines = [
          "Jeevan Kumar M — B.E. CSE (Cyber Security), Chennai, India",
          "Full Stack Developer · AI Systems · Application Security",
        ];
        break;
      case "projects":
        lines = [
          "01. ForensIQ — AI-Assisted Forensic Face Enhancement (98% quality score)",
          "02. Link Roaster AI — Gemini URL Intelligence & Battle Mode",
          "03. PhishGuard · Airshare AI · Queue Cure · Vibe Coding",
          "-> Scrolling to #work...",
        ];
        document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
        break;
      case "skills":
        lines = [
          "Languages : Java, Python, JavaScript, TypeScript, SQL",
          "Frontend  : React, Next.js, Tailwind CSS, GSAP, Three.js",
          "Backend   : Node.js, Express, FastAPI, Spring Boot, PostgreSQL, MongoDB",
          "AI & Sec  : PyTorch, YOLOv8, ArcFace, FAISS, RAG, JWT, Pentesting",
        ];
        break;
      case "hackathons":
        lines = [
          "Smart India Hackathon (2025/2026) · Simverse VIT-AP · Project Viksit Bharat",
          "Gemini.exe 2.0 (Google x MLH) · Orchestrate (HackerRank 24h) · Queue Cure",
          "-> Scrolling to #hackathons...",
        ];
        document.getElementById("hackathons")?.scrollIntoView({ behavior: "smooth" });
        break;
      case "secret":
        tone = "accent";
        lines = [
          "★ EASTER EGG UNLOCKED:",
          "\"Great software feels effortless because someone obsessed over every transition,",
          "edge case, and packet beneath the surface. Thanks for inspecting closer.\"",
        ];
        break;
      case "contact":
        lines = [
          "Email: jeevankumarm06@gmail.com",
          "-> Scrolling to #contact...",
        ];
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        window.setTimeout(() => setOpen(false), 350);
        break;
      default:
        tone = "muted";
        lines = [`Command not found: ${cmd}. Type \`help\` to see available commands.`];
    }

    const id = nextId.current++;
    setHistory((prev) => [...prev, { id, cmd: raw.trim(), lines, tone }]);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open interactive terminal (Ctrl+K)"
        title="Open terminal (Ctrl+K or `)"
        className="fixed bottom-5 left-5 z-40 hidden items-center gap-1.5 rounded-full border border-black/15 bg-white/85 px-3 py-2 font-mono text-[11px] font-semibold text-black/75 shadow-sm backdrop-blur-md transition hover:border-black hover:text-black sm:inline-flex"
      >
        <Terminal className="size-3.5" aria-hidden="true" />
        <span>&gt;_</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive portfolio terminal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="flex h-[420px] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b0c0e] font-mono text-xs text-zinc-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-red-500" />
                <span className="size-2.5 rounded-full bg-amber-400" />
                <span className="size-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 text-[11px] text-zinc-400">
                  jeevan@portfolio ~ interactive-shell
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close terminal"
                className="rounded p-1 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4 leading-relaxed">
              {history.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  {entry.cmd && (
                    <div className="text-zinc-400">
                      <span className="text-purple-400">~</span>{" "}
                      <span className="text-white">{entry.cmd}</span>
                    </div>
                  )}
                  {entry.lines.map((line, idx) => (
                    <p
                      key={idx}
                      className={
                        entry.tone === "accent"
                          ? "text-emerald-400"
                          : entry.tone === "muted"
                            ? "text-zinc-400"
                            : "text-zinc-200"
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 border-t border-white/10 px-4 py-3"
            >
              <span className="text-red-400">&gt;</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type `help`, `secret`, `projects`..."
                aria-label="Terminal command"
                className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-zinc-500"
              />
            </form>
          </div>
        </div>
      )}
    </>
  );
}
