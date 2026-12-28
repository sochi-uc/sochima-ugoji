"use client";

import { useEffect, useRef, type PointerEvent } from "react";

/** Two-line heading. The second line is dim until the follow spot finds it. */
export function SpotHeading({ as: Tag = "h2", top, bottom, id, className = "" }: {
  as?: "h1" | "h2";
  top: string;
  bottom: string;
  id?: string;
  className?: string;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const spot = useRef<HTMLSpanElement>(null);
  const lit = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = heading.current;
    if (!el) return;
    if (el.getBoundingClientRect().top > window.innerHeight) el.classList.add("spot-wait", "spot-late");
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.remove("spot-wait");
        el.classList.add("spot-seen");
        seen.disconnect();
      },
      { threshold: 0.6 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  function follow(event: PointerEvent) {
    if (event.pointerType !== "mouse" || !spot.current || !lit.current) return;
    const box = spot.current.getBoundingClientRect();
    heading.current?.classList.remove("spot-seen");
    lit.current.style.setProperty("--sx", `${((event.clientX - box.left) / box.width) * 100}%`);
  }

  return (
    <Tag ref={heading} id={id} onPointerMove={follow} className={`display ${className}`}>
      <span className="block">{top} </span>
      <span ref={spot} className="spot">
        {bottom}
        <span ref={lit} aria-hidden="true" className="spot-lit">
          {bottom}
        </span>
      </span>
    </Tag>
  );
}
