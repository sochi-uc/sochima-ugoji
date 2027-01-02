"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Award, Briefcase, FolderOpen, House, Mail, Wrench } from "lucide-react";

const items = [
  { id: "home", label: "Home", Icon: House },
  { id: "projects", label: "Projects", Icon: FolderOpen },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "tools", label: "Tools", Icon: Wrench },
  { id: "certificates", label: "Certificates", Icon: Award },
  { id: "contact", label: "Contact", Icon: Mail },
];

/** Every tab keeps its width, so the bar never moves. Only the highlight slides. */
export function Nav({ fixed }: { fixed?: string }) {
  const [active, setActive] = useState(fixed ?? "home");
  const [mark, setMark] = useState<{ left: number; width: number } | null>(null);
  const list = useRef<HTMLUListElement>(null);
  /** Set while a clicked tab is scrolling into place, so the highlight doesn't stop at every section on the way. */
  const heading = useRef<string | null>(null);
  const release = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (fixed) return;
    /** The last section to reach the middle of the screen. On phones the profile card sits above Home, so Home is the fallback. */
    const locate = () => {
      if (heading.current) return;
      const passed = items.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight / 2);
      setActive(passed.at(-1)?.id ?? "home");
    };
    const observer = new IntersectionObserver(locate, { rootMargin: "-45% 0px -50% 0px" });
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const arrived = () => {
      if (heading.current) heading.current = null;
      else locate();
    };
    window.addEventListener("scrollend", arrived);
    return () => {
      observer.disconnect();
      window.removeEventListener("scrollend", arrived);
      clearTimeout(release.current);
    };
  }, [fixed]);

  useLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const measure = () => {
      const tab = el.querySelector<HTMLElement>('[aria-current="true"]')?.parentElement;
      setMark(tab ? { left: tab.offsetLeft, width: tab.offsetWidth } : null);
    };
    measure();
    const resized = new ResizeObserver(measure);
    resized.observe(el);
    return () => resized.disconnect();
  }, [active]);

  const choose = (id: string) => {
    if (fixed) return;
    heading.current = id;
    setActive(id);
    clearTimeout(release.current);
    release.current = setTimeout(() => (heading.current = null), 1500);
  };

  return (
    <nav
      aria-label="Main"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2 rounded-2xl border border-line bg-panel p-1 shadow-[0_12px_40px_rgb(10_8_5/0.6)] lg:bottom-auto lg:top-5"
    >
      <span aria-hidden="true" className="progress" />
      <ul ref={list} className="relative flex">
        {mark && (
          <li
            aria-hidden="true"
            role="presentation"
            className="absolute inset-y-0 left-0 rounded-xl bg-ink transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: mark.width, transform: `translateX(${mark.left}px)` }}
          />
        )}
        {items.map(({ id, label, Icon }) => {
          const on = active === id;
          return (
            <li key={id} className="relative">
              <Link
                href={`/#${id}`}
                onClick={() => choose(id)}
                aria-current={on ? "true" : undefined}
                aria-label={label}
                className={`flex h-11 min-w-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-semibold transition-colors duration-200 max-[340px]:min-w-10 max-[340px]:px-2 ${
                  on ? `text-bg ${mark ? "" : "bg-ink"}` : "text-soft hover:text-ink"
                }`}
              >
                <Icon size={19} aria-hidden="true" />
                <span className="hidden whitespace-nowrap md:inline">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
