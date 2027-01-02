"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize, Pause, Play } from "lucide-react";
import type { Project } from "@/data/projects";

const control = "flex size-11 shrink-0 items-center justify-center rounded-full border border-line transition-colors hover:border-soft hover:bg-line";

export function Demo({ project }: { project: Project }) {
  const video = useRef<HTMLVideoElement>(null);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const { steps, seconds, source } = project.demo;
  const current = steps.findLastIndex(([at]) => time >= at - 0.05);

  useEffect(() => {
    const el = video.current;
    if (el && !matchMedia("(prefers-reduced-motion: reduce)").matches) el.play().catch(() => {});
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };
  const seek = (at: number) => {
    const el = video.current;
    if (!el) return;
    el.currentTime = at + 0.01;
    setTime(at + 0.01);
    el.play().catch(() => {});
  };
  const full = () => {
    const el = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (el?.requestFullscreen) el.requestFullscreen().catch(() => {});
    else el?.webkitEnterFullscreen?.();
  };

  return (
    <figure>
      <div className="shot relative aspect-[8/5] overflow-hidden rounded-2xl bg-bg">
        <video
          ref={video}
          src={`/demos/${project.slug}.mp4`}
          poster={`/thumbs/${project.slug}.webp`}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`Silent demo of ${project.name}. The steps are listed below it.`}
          className="size-full object-cover"
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        />
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button type="button" className={control} onClick={toggle} aria-label={playing ? "Pause the demo" : "Play the demo"}>
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
        <div className="flex flex-1 gap-1" aria-hidden="true">
          {steps.map(([at], index) => {
            const end = steps[index + 1]?.[0] ?? seconds;
            const fill = Math.min(1, Math.max(0, (time - at) / (end - at)));
            return (
              <span key={at} className="h-1 overflow-hidden rounded-full bg-line" style={{ flexGrow: end - at }}>
                <span className="block h-full origin-left bg-orange transition-transform duration-300 ease-linear" style={{ transform: `scaleX(${fill})` }} />
              </span>
            );
          })}
        </div>
        <button type="button" className={control} onClick={full} aria-label="Watch full screen">
          <Maximize size={18} aria-hidden="true" />
        </button>
      </div>
      <ol className="mt-3 grid gap-x-4 sm:grid-cols-2">
        {steps.map(([at, text], index) => (
          <li key={at}>
            <button
              type="button"
              onClick={() => seek(at)}
              aria-current={index === current ? "step" : undefined}
              className={`flex min-h-11 w-full items-start gap-3 rounded-xl px-3 py-2 text-left leading-snug transition-colors hover:bg-line ${index === current ? "text-ink" : "text-soft"}`}
            >
              <span className={`font-bold tabular-nums ${index === current ? "text-orange" : ""}`}>{index + 1}</span>
              {text}
            </button>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 px-3 text-sm text-soft">{source}</figcaption>
    </figure>
  );
}
