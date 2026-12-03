"use client";

import React, { useEffect, useRef, useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";

const TRACK_SRC = "/audio/portfolio-theme.mp3";
const TARGET_VOLUME = 0.35;

export default function AmbientMusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number>(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.sessionStorage.getItem("jeevan_music_muted") === "1";
  });

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      cancelAnimationFrame(fadeRafRef.current);
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  const fadeTo = (target: number, durationMs = 500) => {
    const audio = audioRef.current;
    if (!audio) return;
    cancelAnimationFrame(fadeRafRef.current);
    const start = audio.volume;
    const startedAt = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startedAt) / durationMs);
      audio.volume = Math.max(0, Math.min(1, start + (target - start) * t));
      if (t < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      }
    };

    fadeRafRef.current = requestAnimationFrame(step);
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      cancelAnimationFrame(fadeRafRef.current);
      audio.pause();
      setPlaying(false);
      return;
    }

    try {
      audio.volume = 0;
      audio.muted = muted;
      await audio.play();
      setPlaying(true);
      fadeTo(TARGET_VOLUME, 650);
    } catch {
      setPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("jeevan_music_muted", nextMuted ? "1" : "0");
    }
    if (audio) {
      audio.muted = nextMuted;
    }
  };

  return (
    <>
      <audio ref={audioRef} src={TRACK_SRC} loop preload="none" />

      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-1.5 rounded-full border border-black/15 bg-white/90 p-1.5 text-black shadow-[0_8px_28px_rgba(0,0,0,0.14)] backdrop-blur-md transition-transform hover:scale-[1.02]">
        <button
          type="button"
          onClick={togglePlay}
          aria-pressed={playing}
          aria-label={playing ? "Pause ambient music" : "Play ambient music"}
          className="inline-flex items-center gap-2 rounded-full bg-black px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-black/85"
        >
          {playing ? (
            <Pause className="size-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <Play className="size-3.5 shrink-0" aria-hidden="true" />
          )}
          <span className="whitespace-nowrap">{playing ? "Sound On" : "Play Music"}</span>
          {playing ? (
            <span aria-hidden="true" className="flex items-end gap-0.5 h-3">
              <span className="w-0.5 animate-pulse rounded-full bg-emerald-400 h-2" />
              <span className="w-0.5 animate-pulse rounded-full bg-emerald-400 h-3 [animation-delay:150ms]" />
              <span className="w-0.5 animate-pulse rounded-full bg-emerald-400 h-1.5 [animation-delay:300ms]" />
            </span>
          ) : (
            <Music className="size-3 text-white/70" aria-hidden="true" />
          )}
        </button>

        {playing && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute music" : "Mute music"}
            className="grid size-7 place-items-center rounded-full text-black/70 transition-colors hover:bg-black/10 hover:text-black"
          >
            {muted ? <VolumeX className="size-3.5" aria-hidden="true" /> : <Volume2 className="size-3.5" aria-hidden="true" />}
          </button>
        )}
      </div>
    </>
  );
}
