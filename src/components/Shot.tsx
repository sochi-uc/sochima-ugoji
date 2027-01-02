"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Project picture. Resting a mouse on it plays the silent demo. */
export function Shot({ slug, alt, wide }: { slug: string; alt: string; wide: boolean }) {
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const leave = () => {
    clearTimeout(timer.current);
    setNear(false);
    setReady(false);
  };
  return (
    <span
      data-shot
      className="relative block aspect-[8/5] overflow-hidden rounded-2xl bg-panel"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        timer.current = setTimeout(() => setNear(true), 180);
      }}
      onPointerLeave={leave}
      onClick={leave}
    >
      <Image
        src={`/thumbs/${slug}.webp`}
        alt={alt}
        fill
        sizes={wide ? "(min-width: 1024px) 730px, 92vw" : "(min-width: 1024px) 400px, (min-width: 640px) 45vw, 92vw"}
        className="settle object-cover"
      />
      {near && (
        <video
          src={`/demos/${slug}.mp4`}
          muted
          loop
          playsInline
          autoPlay
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setReady(true)}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </span>
  );
}
