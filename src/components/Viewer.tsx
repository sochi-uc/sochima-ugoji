"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, X, ZoomIn, ZoomOut } from "lucide-react";
import cv from "@/data/cv.json";
import { certificates, type Certificate } from "@/data/certificates";
import { projects, type Project } from "@/data/projects";
import { person } from "@/data/site";
import { Demo } from "./Demo";

const primary = "flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-orange px-6 font-bold text-bg transition-colors hover:bg-orange-bright";
const round = "flex size-11 shrink-0 items-center justify-center rounded-full bg-line text-ink transition-colors hover:bg-ink hover:text-bg";

type View =
  | { kind: "project"; item: Project; before: string; after: string; title: string }
  | { kind: "certificate"; item: Certificate; before: string; after: string; title: string }
  | { kind: "cv"; title: string };

/** Projects, certificates and the CV open over the home page. Each has its own address. */
function find(path: string): View | null {
  const [, section, slug] = path.split("/");
  if (section === "cv") return { kind: "cv", title: `${person.name}’s CV` };
  const around = <T extends { slug: string }>(list: readonly T[]) => {
    const index = list.findIndex((item) => item.slug === slug);
    if (index < 0) return null;
    const at = (step: number) => `/${section}/${list[(index + step + list.length) % list.length].slug}`;
    return { item: list[index], before: at(-1), after: at(1) };
  };
  if (section === "projects") {
    const hit = around(projects);
    return hit && { kind: "project", title: hit.item.name, ...hit };
  }
  if (section === "certificates") {
    const hit = around(certificates);
    return hit && { kind: "certificate", title: hit.item.title, ...hit };
  }
  return null;
}

/** Morphs the clicked picture into the open one where the browser supports it. */
function morph(from: Element | null, update: () => void, to?: () => Element | null) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return update();
  const name = (el: Element | null | undefined, value: string) => (el as HTMLElement | null)?.style.setProperty("view-transition-name", value);
  let target: Element | null | undefined;
  name(from, "shot");
  const run = document.startViewTransition(() => {
    name(from, "");
    update();
    target = to?.();
    name(target, "shot");
  });
  // Resizing mid-animation cancels it. The pop-up still opens, so there is nothing to handle.
  run.ready.catch(() => {});
  run.finished.finally(() => name(target, "")).catch(() => {});
}

export function Viewer() {
  const path = usePathname();
  const [shown, setShown] = useState(path);
  const [startOpen] = useState(() => find(path) !== null);
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const pushed = useRef(false);
  const view = find(shown);
  const open = view !== null;

  useEffect(() => setShown(path), [path]);

  useLayoutEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.matches(":modal")) {
      el.removeAttribute("open");
      el.showModal();
    }
    if (!open && el.open) el.close();
  }, [open]);

  useEffect(() => {
    body.current?.scrollTo(0, 0);
    const title = find(shown)?.title;
    document.title = title ? `${title} | ${person.name}` : `${person.name}, full stack engineer`;
  }, [shown]);

  const picture = (href: string) => document.querySelector(`a[data-view][href="${href}"] [data-shot]`);

  const go = useCallback((href: string, replace = false) => {
    const swap = () => flushSync(() => setShown(href));
    if (replace) swap();
    else morph(picture(href), swap, () => document.querySelector("dialog .shot"));
    window.history[replace ? "replaceState" : "pushState"](null, "", href);
    if (!replace) pushed.current = true;
  }, []);

  const close = useCallback(() => {
    morph(document.querySelector("dialog .shot"), () => flushSync(() => setShown("/")), () => picture(shown));
    if (pushed.current) window.history.back();
    else window.history.pushState(null, "", "/");
    pushed.current = false;
  }, [shown]);

  const contact = useCallback(() => {
    close();
    // Closing goes back a page, and the browser then restores the old scroll position. Move after that.
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView();
      document.getElementById("contact-name")?.focus({ preventScroll: true });
    }, 500);
  }, [close]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>("a[data-view]");
      if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      go(link.pathname);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [go]);

  return (
    <dialog
      ref={dialog}
      open={startOpen || undefined}
      aria-labelledby="viewer-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => event.target === dialog.current && close()}
      className="viewer fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none overflow-hidden bg-panel text-ink sm:h-[calc(100dvh-3rem)] sm:w-[min(84rem,calc(100%-3rem))] sm:rounded-3xl"
    >
      {view && (
        <div className="flex h-full flex-col">
          <header className="flex shrink-0 items-center gap-3 border-b border-line py-3 pl-5 pr-3 sm:pl-8 sm:pr-5">
            <h2 id="viewer-title" tabIndex={-1} autoFocus className="min-w-0 flex-1 truncate text-lg font-bold outline-none sm:text-xl">{view.title}</h2>
            {view.kind !== "cv" && (
              <>
                <button type="button" className={round} onClick={() => go(view.before, true)} aria-label={`Previous ${view.kind}`}>
                  <ArrowLeft size={19} aria-hidden="true" />
                </button>
                <button type="button" className={round} onClick={() => go(view.after, true)} aria-label={`Next ${view.kind}`}>
                  <ArrowRight size={19} aria-hidden="true" />
                </button>
              </>
            )}
            <button type="button" className={round} onClick={close} aria-label="Close">
              <X size={20} aria-hidden="true" />
            </button>
          </header>
          <div ref={body} className="min-h-0 flex-1 overflow-y-auto overscroll-contain" tabIndex={0} role="region" aria-label={view.title}>
            {view.kind === "project" && <ProjectView key={view.item.slug} project={view.item} onNext={() => go(view.after, true)} onContact={contact} />}
            {view.kind === "certificate" && <CertificateView certificate={view.item} />}
            {view.kind === "cv" && <CvView />}
          </div>
        </div>
      )}
    </dialog>
  );
}

function ProjectView({ project, onNext, onContact }: { project: Project; onNext: () => void; onContact: () => void }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <div className="p-5 pb-14 sm:p-8">
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
      <div className="min-w-0 lg:sticky lg:top-8 lg:self-start">
        <Demo project={project} />
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{project.line}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className={primary}>
              Visit the site <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
          {project.code && (
            <a href={project.code} target="_blank" rel="noreferrer" className={primary}>
              Read the code <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
          {project.note && <p className="text-sm text-soft">{project.note}</p>}
        </div>
        <h3 className="mt-9 text-xl font-bold">The problem</h3>
        <p className="mt-2 text-soft">{project.problem}</p>
        <div className="on-light mt-8 rounded-2xl bg-paper p-6 text-bg">
          <h3 className="font-semibold text-paper-soft">What’s new about it</h3>
          <p className="mt-1 text-xl font-bold leading-snug">{project.fresh.title}</p>
          <p className="mt-2">{project.fresh.body}</p>
        </div>
        <h3 className="mt-9 text-xl font-bold">What it does</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-soft marker:text-orange">
          {project.built.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {project.decisions.map(({ title, body }) => (
          <div key={title}>
            <h3 className="mt-8 text-xl font-bold">{title}</h3>
            <p className="mt-2 text-soft">{body}</p>
          </div>
        ))}
        <p className="mt-9 border-t border-line pt-5 text-sm text-soft">
          {project.kind}. Built with {project.stack.join(", ")}.
        </p>
      </div>
    </div>
      <div className="mt-10 grid gap-5 border-t border-line pt-8 sm:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <button type="button" onClick={onNext} className="group flex items-center gap-5 rounded-3xl bg-line p-4 text-left transition-colors hover:bg-ink hover:text-bg">
          <span className="relative block aspect-[8/5] w-28 shrink-0 overflow-hidden rounded-xl sm:w-44">
            <Image src={`/thumbs/${next.slug}.webp`} alt="" fill sizes="180px" className="object-cover" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold">Next project</span>
            <span className="mt-1 block text-xl font-bold leading-tight">{next.name}</span>
            <span className="mt-1 hidden leading-snug sm:block">{next.line}</span>
          </span>
          <ArrowRight aria-hidden="true" className="mr-2 shrink-0 transition-transform group-hover:translate-x-1 max-sm:hidden" />
        </button>
        <button type="button" onClick={onContact} className="group flex min-h-24 items-end justify-between gap-4 rounded-3xl bg-orange p-6 text-left text-xl font-bold leading-tight text-bg transition-colors hover:bg-orange-bright">
          Hiring for work like this?
          <ArrowUpRight aria-hidden="true" className="shrink-0" />
        </button>
      </div>
    </div>
  );
}

function CertificateView({ certificate }: { certificate: Certificate }) {
  const { slug, title, issuer, date, detail, width, height, verify } = certificate;
  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-6 p-5 sm:p-8">
      <Image
        key={slug}
        src={`/certificates/${slug}.webp`}
        alt={`Certificate: ${title}, awarded to Sochima Ugoji by ${issuer}`}
        width={width}
        height={height}
        sizes="(min-width: 1000px) 900px, 95vw"
        className="shot h-auto max-h-[66dvh] w-auto max-w-full rounded-xl"
      />
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-center">
        <p className="text-soft">
          <span className="font-semibold text-ink">{issuer}</span>
          <br />
          {date}. {detail}.
        </p>
        {verify && (
          <a href={verify} target="_blank" rel="noreferrer" className={primary}>
            Verify on Credly <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

function CvView() {
  const [large, setLarge] = useState(false);
  const box = ([left, top, width, height]: number[]) => ({ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` });
  return (
    <div className="p-3 pb-10 sm:p-8">
      <div className="mb-5 flex flex-wrap justify-center gap-3">
        <a href={person.cv} download className={primary}>
          <Download size={18} aria-hidden="true" /> Download PDF
        </a>
        <button type="button" onClick={() => setLarge(!large)} className="flex h-12 items-center gap-2 whitespace-nowrap rounded-full border border-line px-6 font-semibold transition-colors hover:border-soft">
          {large ? <ZoomOut size={18} aria-hidden="true" /> : <ZoomIn size={18} aria-hidden="true" />}
          {large ? "Fit to screen" : "Zoom in"}
        </button>
      </div>
      <div className={large ? "overflow-x-auto" : ""} tabIndex={large ? 0 : undefined} role={large ? "group" : undefined} aria-label={large ? "CV page, enlarged" : undefined}>
        <div className={`cv-page relative mx-auto overflow-hidden rounded-lg bg-white ${large ? "w-[max(170%,72rem)] sm:w-[84rem]" : "w-full max-w-[56rem]"}`}>
          <Image src="/images/cv.webp" alt="" width={cv.width} height={cv.height} priority sizes={large ? "1344px" : "(min-width: 960px) 896px, 95vw"} className="block h-auto w-full" />
          {(cv.lines as [string, number, number, number, number, number][]).map(([text, left, top, width, height, size], index) => (
            <p key={index} className="absolute whitespace-pre leading-none text-transparent" style={{ ...box([left, top, width, height]), fontSize: `${size}cqw` }}>
              {text}
            </p>
          ))}
          {(cv.links as [string, number, number, number, number][]).map(([href, ...area]) => (
            <a key={href} href={href} target="_blank" rel="noreferrer" aria-label={href.replace(/^mailto:|^https:\/\/(www\.)?|\/$/g, "")} className="on-light absolute" style={box(area)} />
          ))}
        </div>
      </div>
    </div>
  );
}
