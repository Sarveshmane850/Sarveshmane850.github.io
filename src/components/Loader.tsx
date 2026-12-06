"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

/** Short intro: counter + name wipe, then the panel lifts away. Shown once per browser session. */
export function Loader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setShow(false);
      return;
    }
    window.__lenis?.stop();
    const start = performance.now();
    const dur = 1300;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setShow(false);
          try {
            sessionStorage.setItem("intro-seen", "1");
          } catch {}
        }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!show) window.__lenis?.start();
  }, [show]);

  const boot = ["loading test suites", "warming up agents", "connecting tools", "ready"];
  const step = Math.min(boot.length - 1, Math.floor(count / 26));

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-graphite p-6 text-bone md:p-10"
          exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
          style={{ clipPath: "inset(0 0 0% 0)" }}
          aria-hidden
        >
          <ul className="space-y-1 font-mono text-[11px] text-bone/60">
            {boot.slice(0, step + 1).map((b, i) => (
              <li key={b}>
                <span className="text-signal">›</span> {b}
                {i < step || b === "ready" ? <span className="text-bone/90"> … ok</span> : <span className="animate-pulse"> …</span>}
              </li>
            ))}
          </ul>
          <div className="flex items-end justify-between gap-6">
            <div className="overflow-hidden">
              <motion.p
                className="font-serif text-[13vw] font-[350] italic leading-[0.95] tracking-[-0.03em] md:text-[8vw]"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                {site.shortName}
              </motion.p>
            </div>
            <p className="font-mono text-4xl tabular-nums md:text-6xl">
              {String(count).padStart(3, "0")}
            </p>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-bone/10">
            <div className="h-full bg-signal" style={{ width: `${count}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
