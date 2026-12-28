"use client";

import { useEffect } from "react";

/**
 * Brings [data-in] elements in as they reach the screen.
 * Only what starts below the fold is hidden, and only once this runs, so the page is complete without it.
 */
export function Motion() {
  useEffect(() => {
    const openCertificates = (event: MouseEvent) => {
      if (!(event.target as Element).closest('a[href="/#certificates"]')) return;
      document.querySelector<HTMLDetailsElement>("#certificates details")?.setAttribute("open", "");
    };
    document.addEventListener("click", openCertificates);

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
          const passed = boundingClientRect.bottom < 0;
          if (!isIntersecting && !passed) return;
          target.classList.remove("wait");
          if (!passed) target.classList.add("arrive");
          observer.unobserve(target);
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll("[data-in]").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.classList.add("wait");
        observer.observe(el);
      });
    }
    return () => {
      observer.disconnect();
      document.removeEventListener("click", openCertificates);
      document.querySelectorAll(".wait").forEach((el) => el.classList.remove("wait"));
    };
  }, []);
  return null;
}
