"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Moon, Plus, Sun } from "lucide-react";
import { useState } from "react";
import { sides } from "@/content/site";

/** Split section: the day job on a light panel, the AI side on a dark one. The hovered side widens. */
export function TwoSides() {
  const [hover, setHover] = useState<string | null>(null);
  const reduce = useReducedMotion();

  return (
    <section aria-label="Two sides of my work" className="relative flex flex-col md:flex-row">
      {sides.map((s, i) => {
        const day = s.key === "day";
        const grow = hover === null ? 1 : hover === s.key ? 1.35 : 0.85;
        return (
          <motion.div
            key={s.key}
            data-theme={day ? "bone" : "graphite"}
            onPointerEnter={() => setHover(s.key)}
            onPointerLeave={() => setHover(null)}
            animate={reduce ? undefined : { flexGrow: grow }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ flexGrow: 1, flexBasis: 0 }}
            className={`relative flex min-h-[78vh] flex-col justify-between overflow-hidden px-6 py-16 md:px-12 md:py-24 ${
              day ? "bg-paper text-graphite" : "bg-graphite text-bone"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] opacity-70">
                {day ? <Sun size={14} /> : <Moon size={14} />}
                {s.label}
              </span>
              <span className="font-mono text-[11px] opacity-50">0{i + 1}</span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 1, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-16"
            >
              <p className={`text-sm ${day ? "text-cobalt" : "text-signal-soft"}`}>{s.where}</p>
              <h2 className="mt-3 font-serif text-[clamp(3rem,6.5vw,6.2rem)] font-[340] leading-[0.92] tracking-[-0.035em]">
                {day ? s.title : <em className="italic">{s.title}</em>}
              </h2>
              <p className={`mt-6 max-w-md text-[15px] leading-relaxed md:text-base ${day ? "text-graphite/70" : "text-bone/70"}`}>{s.body}</p>
              <ul className="mt-8 flex max-w-lg flex-wrap gap-1.5">
                {s.tools.map((t) => (
                  <li key={t} className={`rounded-full px-3.5 py-1.5 text-[13px] ring-1 ring-inset ${day ? "ring-graphite/20" : "ring-bone/20"}`}>
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        );
      })}

      {/* the join */}
      <span
        aria-hidden
        className="absolute left-1/2 top-1/2 z-10 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-signal text-graphite shadow-[0_20px_40px_-12px_rgba(255,90,44,0.6)] md:flex"
        style={{ left: hover === "day" ? "61.4%" : hover === "night" ? "38.6%" : "50%", transition: "left .8s cubic-bezier(.16,1,.3,1)" }}
      >
        <Plus size={22} />
      </span>
    </section>
  );
}
