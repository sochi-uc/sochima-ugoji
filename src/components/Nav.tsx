"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Award, Briefcase, FolderOpen, House, Mail, Wrench } from "lucide-react";

const items = [
  { id: "home", label: "Home", Icon: House },
  { id: "projects", label: "Projects", Icon: FolderOpen },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "tools", label: "Tools", Icon: Wrench },
  { id: "certificates", label: "Certificates", Icon: Award },
  { id: "contact", label: "Contact", Icon: Mail },
];

export function Nav({ fixed }: { fixed?: string }) {
  const [active, setActive] = useState(fixed ?? "home");

  useEffect(() => {
    if (fixed) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [fixed]);

  return (
    <nav
      aria-label="Main"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2 rounded-2xl border border-line bg-panel p-1 shadow-[0_12px_40px_rgb(10_8_5/0.6)] lg:bottom-auto lg:top-5"
    >
      <span aria-hidden="true" className="progress" />
      <ul className="flex">
        {items.map(({ id, label, Icon }) => {
          const on = active === id;
          return (
            <li key={id}>
              <Link
                href={`/#${id}`}
                aria-current={on ? "true" : undefined}
                aria-label={label}
                className={`group relative flex h-11 min-w-11 max-[340px]:min-w-10 items-center justify-center gap-2 rounded-xl px-3 max-[340px]:px-2 text-sm font-semibold transition-colors ${
                  on ? "bg-ink text-bg" : "text-soft hover:bg-line hover:text-ink"
                }`}
              >
                <Icon size={19} aria-hidden="true" />
                {on ? (
                  <span className="max-[440px]:hidden">{label}</span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-full mt-3 hidden whitespace-nowrap rounded-md bg-ink px-2 py-1 text-xs text-bg opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:block"
                  >
                    {label}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
