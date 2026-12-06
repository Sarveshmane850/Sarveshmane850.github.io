"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink, FileText, Lock, X } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { labProjects, projects, type Project } from "@/content/site";
import { ProjectVisual } from "./ProjectVisual";
import { GithubIcon } from "./ui/BrandIcons";
import { Eyebrow } from "./ui/Eyebrow";
import { ScrambleText } from "./ui/ScrambleText";

const EASE = [0.16, 1, 0.3, 1] as const;
const statusLabel: Record<Project["status"], string> = { work: "Built at work", research: "Published research", live: "Live", "in-progress": "In progress", concept: "Concept" };
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Project buttons. A link without a URL renders as a labelled "pending" state; private work shows a note instead. */
function ProjectLinks({ p, size = "sm" }: { p: Project; size?: "sm" | "lg" }) {
  const base = size === "lg" ? "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium" : "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium";
  const iconSize = size === "lg" ? 16 : 13;
  const icon = (k: Project["links"][number]["icon"]) =>
    k === "github" ? <GithubIcon size={iconSize} /> : k === "paper" ? <FileText size={iconSize} /> : <ExternalLink size={iconSize} />;

  if (!p.links.length && p.privateNote) {
    return (
      <p className={`relative z-10 inline-flex max-w-xs items-start gap-2 text-bone/55 ${size === "lg" ? "text-sm" : "text-xs"}`}>
        <Lock size={iconSize} className="mt-0.5 shrink-0" />
        {p.privateNote}
      </p>
    );
  }
  return (
    <div className="relative z-10 flex flex-wrap gap-2">
      {p.links.map((it) =>
        it.href ? (
          <a key={it.label} href={it.href} target="_blank" rel="noreferrer" className={`${base} bg-bone text-graphite transition-colors hover:bg-signal hover:text-bone`}>
            {icon(it.icon)}
            {it.label}
            <ArrowUpRight size={12} />
          </a>
        ) : (
          <span
            key={it.label}
            aria-disabled="true"
            title={`Add the ${it.label} URL for this project in src/content/site.ts`}
            className={`${base} cursor-not-allowed text-bone/45`}
            style={{ outline: "1px dashed rgba(238,234,226,.2)", outlineOffset: "-1px" }}
          >
            {icon(it.icon)}
            {it.label}
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] opacity-80">· pending</span>
          </span>
        ),
      )}
    </div>
  );
}

type CardProps = { p: Project; onOpen: (p: Project, el: HTMLElement) => void; wide?: boolean };

function ProjectCard({ p, onOpen, wide }: CardProps) {
  const [active, setActive] = useState(false);
  return (
    <article
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocusCapture={() => setActive(true)}
      onBlurCapture={() => setActive(false)}
      className={`group relative flex overflow-hidden rounded-[1.75rem] bg-graphite-soft ring-1 ring-inset ring-bone/10 transition-[box-shadow] duration-700 hover:ring-bone/25 ${
        wide ? "h-[min(66vh,600px)] w-[min(78vw,1060px)] shrink-0 flex-row" : "flex-col"
      }`}
    >
      <div className={`relative overflow-hidden bg-[#0c0c0e] ${wide ? "w-[54%]" : "aspect-[16/11]"} p-8 md:p-12`}>
        <span className="absolute left-6 top-6 font-serif text-[5.5rem] font-[300] italic leading-none text-bone/[0.07] md:text-[8rem]" aria-hidden>
          {p.index}
        </span>
        <div className="relative h-full transition-transform duration-1000 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]">
          <ProjectVisual kind={p.visual} active={active} labels={p.visualLabels} />
        </div>
      </div>

      <div className={`flex flex-1 flex-col p-6 md:p-9 ${wide ? "" : ""}`}>
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/55">
          <span>Case {p.index}</span>
          <span className="rounded-full bg-signal/15 px-2.5 py-1 text-signal-soft">{statusLabel[p.status]}</span>
        </div>
        <h3 className="mt-5 font-serif text-[2rem] font-[380] leading-[1.02] tracking-[-0.02em] text-bone md:text-[2.6rem]">
          <button type="button" onClick={(e) => onOpen(p, e.currentTarget)} className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none" aria-haspopup="dialog">
            {p.title}
          </button>
        </h3>
        <p className="mt-4 text-[15px] leading-relaxed text-bone/65">{p.tagline}</p>
        <ul className="mt-6 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <li key={s} className="rounded-full bg-bone/[0.06] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-bone/75">
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
          <ProjectLinks p={p} />
          <span className="inline-flex items-center gap-2 text-[13px] text-bone/70 transition-colors group-hover:text-bone">
            Case study
            <span className="flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-inset ring-bone/25 transition-all duration-500 group-hover:-rotate-45 group-hover:bg-signal group-hover:ring-signal">
              <ArrowRight size={15} />
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}

function CaseStudy({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.__lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      window.__lenis?.start();
    };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[80] flex items-end justify-center md:items-center md:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.35 } }}>
      <button aria-label="Close case study" tabIndex={-1} onClick={onClose} className="absolute inset-0 bg-graphite/80 backdrop-blur-sm" />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`cs-${p.id}`}
        data-lenis-prevent
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%", transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } }}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-t-[1.75rem] bg-graphite text-bone ring-1 ring-inset ring-bone/10 md:rounded-[1.75rem]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-bone/10 bg-graphite/90 px-6 py-4 backdrop-blur md:px-10">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-bone/60">
            Case study {p.index} · <span className="text-signal-soft">{statusLabel[p.status]}</span>
          </span>
          <button ref={closeRef} onClick={onClose} className="rounded-full p-2 ring-1 ring-inset ring-bone/20 transition-colors hover:bg-bone hover:text-graphite" aria-label="Close case study">
            <X size={16} />
          </button>
        </div>

        <div className="px-6 pb-12 pt-8 md:px-10">
          <h3 id={`cs-${p.id}`} className="font-serif text-[clamp(2.4rem,6vw,4.5rem)] font-[350] leading-[0.98] tracking-[-0.03em]">
            {p.title}
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-bone/70">{p.tagline}</p>

          <div className="mt-8 aspect-[16/8] rounded-2xl bg-[#0c0c0e] p-6 ring-1 ring-inset ring-bone/10 md:p-12">
            <ProjectVisual kind={p.visual} active labels={p.visualLabels} />
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {[
              ["Problem", p.problem],
              ["Solution", p.solution],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal-soft">{k}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-bone/80">{v}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal-soft">Pipeline</p>
            <ol className="mt-4 flex flex-wrap items-center gap-2">
              {p.flow.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className={`rounded-full px-4 py-2 text-sm ${i === Math.floor(p.flow.length / 2) ? "bg-signal text-graphite" : "ring-1 ring-inset ring-bone/20"}`}>{step}</span>
                  {i < p.flow.length - 1 && <ArrowRight size={14} className="text-bone/40" aria-hidden />}
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal-soft">Key features</p>
              <ul className="mt-4 divide-y divide-bone/10 border-y border-bone/10">
                {p.features.map((f, i) => (
                  <li key={f} className="flex gap-4 py-3 text-[15px] text-bone/85">
                    <span className="font-mono text-[11px] text-bone/40">0{i + 1}</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal-soft">Tech stack</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <li key={s} className="rounded-full px-3.5 py-1.5 text-sm ring-1 ring-inset ring-bone/20">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ProjectLinks p={p} size="lg" />
              </div>
              {p.status === "concept" && (
                <p className="mt-6 text-xs leading-relaxed text-bone/45">Proposed project. Architecture and features describe the intended build; no metrics or deployment are claimed yet.</p>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Desktop: cards travel sideways while the section is pinned. */
function HorizontalTrack({ onOpen }: { onOpen: CardProps["onOpen"] }) {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [index, setIndex] = useState(0);

  useIsoLayoutEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: pinRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  useMotionValueEvent(scrollYProgress, "change", (v) => setIndex(Math.min(projects.length - 1, Math.round(v * (projects.length - 1)))));

  return (
    <div ref={pinRef} className="relative hidden lg:block" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16">
        <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-6 px-10 will-change-transform">
          {projects.map((p) => (
            <ProjectCard key={p.id} p={p} onOpen={onOpen} wide />
          ))}
        </motion.div>
        <div className="mx-auto mt-10 flex w-full max-w-[1440px] items-center gap-6 px-10 font-mono text-[11px] text-bone/60">
          <span className="tabular-nums text-bone">
            {String(index + 1).padStart(2, "0")} <span className="text-bone/40">/ {String(projects.length).padStart(2, "0")}</span>
          </span>
          <span className="relative h-px flex-1 bg-bone/15">
            <motion.span style={{ width: bar }} className="absolute inset-y-0 left-0 bg-signal" />
          </span>
          <span className="uppercase tracking-[0.14em]">Scroll to explore</span>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<Project | null>(null);
  const [mounted, setMounted] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 25%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], ["4rem", "2.25rem"]);
  useEffect(() => setMounted(true), []);

  const onOpen = useCallback((p: Project, el: HTMLElement) => {
    opener.current = el;
    setOpen(p);
  }, []);
  const close = useCallback(() => {
    setOpen(null);
    setTimeout(() => opener.current?.focus({ preventScroll: true }), 50);
  }, []);

  return (
    <motion.section
      ref={ref}
      id="work"
      data-theme="graphite"
      style={{ scale, borderTopLeftRadius: radius, borderTopRightRadius: radius }}
      className="relative z-10 -mt-24 origin-top bg-graphite text-bone"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-24 md:px-10 md:pt-32">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow label="Selected work" className="mb-6 text-bone/60" />
            <ScrambleText as="h2" text="Things I've built" className="block font-serif text-[clamp(3.2rem,8.5vw,8rem)] font-[330] leading-[0.92] tracking-[-0.035em]" />
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-bone/60">
            Two built at work, two from my own time: AI-assisted test automation, computer-vision research and a full-stack app. Open any one for the full case study.
          </p>
        </div>
      </div>

      <HorizontalTrack onOpen={onOpen} />

      {/* Tablet & mobile: a simple stack */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-5 px-5 pb-28 pt-14 md:grid-cols-2 md:px-10 lg:hidden">
        {projects.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.9, delay: (i % 2) * 0.1, ease: EASE }}
          >
            <ProjectCard p={p} onOpen={onOpen} />
          </motion.div>
        ))}
      </div>
      <div className="hidden h-28 lg:block" />

      {/* AI Lab: personal AI projects */}
      <div id="lab" className="mx-auto max-w-[1440px] scroll-mt-24 border-t border-bone/10 px-5 pb-28 pt-24 md:px-10 md:pb-36 md:pt-32">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow label="AI Lab" className="mb-6 text-bone/60" />
            <ScrambleText as="h2" text="Built after hours" className="block font-serif text-[clamp(2.8rem,7vw,6.5rem)] font-[330] italic leading-[0.94] tracking-[-0.035em]" />
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-bone/60">
            Personal AI projects where testing meets LLMs, agents and MCP. Each is marked as a concept until its code is public.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {labProjects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.9, delay: (i % 2) * 0.1, ease: EASE }}
              className={i % 2 === 1 ? "md:mt-16" : ""}
            >
              <ProjectCard p={p} onOpen={onOpen} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Portalled: the section is transformed, which would break position:fixed inside it. */}
      {mounted && createPortal(<AnimatePresence>{open && <CaseStudy key={open.id} p={open} onClose={close} />}</AnimatePresence>, document.body)}
    </motion.section>
  );
}
