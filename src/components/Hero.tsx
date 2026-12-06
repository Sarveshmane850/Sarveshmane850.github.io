"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { hero, site } from "@/content/site";
import { Magnetic } from "./ui/Magnetic";

const AgentGraph = dynamic(() => import("./AgentGraph"), { ssr: false });

const EASE = [0.16, 1, 0.3, 1] as const;

/** Mono "terminal" card that streams an agent run, line by line, on a loop. */
function AgentTrace() {
  const reduce = useReducedMotion();
  // Start empty on both server and client; reduced-motion users get every line at once after mount.
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduce) {
      setN(hero.trace.length);
      return;
    }
    const id = setInterval(() => setN((v) => (v >= hero.trace.length + 3 ? 0 : v + 1)), 900);
    return () => clearInterval(id);
  }, [reduce]);
  const shown = hero.trace.slice(0, Math.min(n, hero.trace.length));
  return (
    <div className="w-[min(100%,360px)] max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-2xl border border-bone/15 bg-graphite/85 p-4 text-bone shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-bone/25" />
          <span className="h-2 w-2 rounded-full bg-bone/25" />
          <span className="h-2 w-2 rounded-full bg-signal" />
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-bone/45">simulated agent run</span>
      </div>
      <ul className="h-[132px] space-y-1 overflow-hidden font-mono text-[10px] leading-5 sm:text-[11px]" aria-hidden>
        <AnimatePresence initial={false}>
          {shown.map((l, i) => (
            <motion.li
              key={`${l}-${i}`}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className={`whitespace-pre ${l.startsWith("done") ? "text-signal-soft" : "text-bone/80"}`}
            >
              <span className="text-bone/35">›</span> {l}
            </motion.li>
          ))}
        </AnimatePresence>
        {n < hero.trace.length && <li className="inline-block h-3.5 w-1.5 animate-pulse bg-bone/70" />}
      </ul>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [verb, setVerb] = useState(-1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const yGraph = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  // Index the accent words so they can be underlined in turn.
  const accentIndex: Record<string, number> = {};
  let accents = 0;
  hero.headline.forEach((ln, li) =>
    ln.forEach((w, wi) => {
      if (w.accent) accentIndex[`${li}-${wi}`] = accents++;
    }),
  );

  // Underline each accent in turn, then all together, then loop.
  useEffect(() => {
    const total = hero.headline.flat().filter((w) => w.accent).length;
    if (reduce) {
      setVerb(total);
      return;
    }
    const start = setTimeout(() => setVerb(0), 1400);
    const id = setInterval(() => setVerb((v) => (v + 1) % (total + 1)), 1700);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [reduce]);

  const line = (delay: number) => ({
    initial: { y: "105%" },
    animate: { y: "0%" },
    transition: { duration: 1.05, delay, ease: EASE },
  });

  return (
    <section ref={ref} id="top" data-theme="cobalt" className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-cobalt text-bone">
      {/* soft light from the top-right, to give the field depth */}
      <div className="pointer-events-none absolute -right-[20%] -top-[30%] h-[80vh] w-[80vh] rounded-full bg-[#5b70ff] opacity-40 blur-[120px]" aria-hidden />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-5 pb-10 pt-32 md:px-10 lg:grid-cols-12 lg:gap-6">
        <motion.div style={{ y: yText, opacity: fade }} className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
            className="flex flex-wrap items-center gap-x-4 gap-y-3"
          >
            <p className="flex items-center gap-3 text-lg md:text-xl">
              {site.portrait && (
                <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-bone/40">
                  <Image src={site.portrait} alt="" fill sizes="40px" className="object-cover object-top" priority />
                </span>
              )}
              <span>{hero.greeting} <span className="font-serif italic">{site.name}</span></span>
            </p>
            <span className="inline-flex items-center gap-2.5 rounded-full bg-bone/10 py-1.5 pl-2.5 pr-3.5 ring-1 ring-inset ring-bone/20">
              <span className="relative flex h-2 w-2">
                {site.availability.open && <span className="pulse-ring absolute inset-0 rounded-full bg-[#7dffa8]" />}
                <span className={`relative h-2 w-2 rounded-full ${site.availability.open ? "bg-[#7dffa8]" : "bg-bone/50"}`} />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em]">{site.availability.label}</span>
            </span>
          </motion.div>

          <h1 className="mt-7 font-serif text-[clamp(3rem,8vw,7.8rem)] font-[350] leading-[0.94] tracking-[-0.035em]">
            <span className="sr-only">
              {site.name}, {site.role}.{" "}
            </span>
            {hero.headline.map((ln, li) => (
              <span key={li} className="block overflow-hidden pb-[0.06em]">
                <motion.span className="block" {...line(0.35 + li * 0.13)}>
                  {ln.map((w, wi) => {
                    const ai = w.accent ? accentIndex[`${li}-${wi}`] : -1;
                    const on = verb === accents || verb === ai;
                    return (
                      <span key={wi}>
                        {w.accent ? (
                          <em className={`draw-line italic ${w.signal ? "text-signal-soft" : ""}`} data-on={on}>
                            {w.t}
                          </em>
                        ) : (
                          <span className={w.signal ? "text-signal-soft" : undefined}>{w.t}</span>
                        )}
                        {wi < ln.length - 1 ? " " : ""}
                      </span>
                    );
                  })}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.85, ease: EASE }}
            className="mt-8 max-w-[34rem] text-base leading-relaxed text-bone/80 md:text-[17px]"
          >
            {hero.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-2.5 sm:gap-3"
          >
            <Magnetic>
              <a href="#work" className="group inline-flex items-center gap-2 rounded-full bg-bone px-5 py-3 text-sm font-medium text-graphite transition-colors hover:bg-signal hover:text-bone sm:px-6 sm:py-3.5">
                Explore My Work
                <ArrowDownRight size={16} className="transition-transform duration-500 group-hover:-rotate-45" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium ring-1 ring-inset ring-bone/40 transition-colors hover:bg-bone/10 hover:ring-bone sm:px-6 sm:py-3.5">
                Let&apos;s Connect
                <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: yGraph }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.35, ease: EASE }}
          className="relative h-[52vh] min-h-[380px] lg:col-span-5 lg:h-[74vh]"
        >
          <AgentGraph />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.3, ease: EASE }}
            className="absolute bottom-2 left-0 lg:-left-10"
          >
            <AgentTrace />
          </motion.div>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto hidden w-full max-w-[1440px] items-center justify-between px-5 pb-6 font-mono md:flex text-[10px] uppercase tracking-[0.16em] text-bone/70 md:px-10 md:text-[11px]">
        <span>{site.role}</span>
        <span className="hidden md:inline">Based in {site.location}</span>
        <a href="#about" className="flex items-center gap-3 hover:text-bone">
          Scroll
          <span className="relative block h-6 w-px overflow-hidden bg-bone/30">
            <motion.span className="absolute left-0 top-0 block h-1/2 w-px bg-bone" animate={{ y: ["-100%", "200%"] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
          </span>
        </a>
      </div>
    </section>
  );
}
