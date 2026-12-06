"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/content/site";
import { Eyebrow } from "./ui/Eyebrow";
import { SplitText } from "./ui/SplitText";

/** Card skins + bento placement, in the same order as `skills` in site.ts. */
const layout = [
  { span: "md:col-span-2", skin: "bg-cobalt text-bone", chip: "ring-bone/30" },
  { span: "md:col-span-4 md:row-span-2", skin: "bg-graphite text-bone", chip: "ring-bone/25", feature: true },
  { span: "md:col-span-2", skin: "bg-paper text-graphite", chip: "ring-graphite/20" },
  { span: "md:col-span-3", skin: "bg-paper text-graphite", chip: "ring-graphite/20" },
  { span: "md:col-span-3", skin: "bg-signal text-graphite", chip: "ring-graphite/25" },
];

/** A drifting "embedding space": three clusters of points. */
function EmbeddingField() {
  const reduce = useReducedMotion();
  const clusters = [
    { cx: 120, cy: 90, label: "agents" },
    { cx: 330, cy: 70, label: "vision" },
    { cx: 250, cy: 190, label: "MCP" },
  ];
  const rand = (n: number) => {
    const x = Math.sin(n * 91.7 + 13.3) * 43758.5453;
    return x - Math.floor(x);
  };
  return (
    <svg viewBox="0 0 440 250" className="h-full w-full" aria-hidden>
      {clusters.map((c, ci) =>
        Array.from({ length: 14 }, (_, i) => {
          const a = rand(ci * 40 + i) * Math.PI * 2;
          const r = 8 + rand(ci * 40 + i + 7) * 38;
          // Rounded so server and browser render identical numbers (avoids hydration mismatches).
          const x = Math.round((c.cx + Math.cos(a) * r * 1.3) * 10) / 10;
          const y = Math.round((c.cy + Math.sin(a) * r * 0.8) * 10) / 10;
          return (
            <motion.circle
              key={`${ci}-${i}`}
              cx={x}
              cy={y}
              r={i === 0 ? 4.5 : 2.6}
              fill={i === 0 ? "#ff5a2c" : "#eeeae2"}
              fillOpacity={i === 0 ? 1 : 0.55}
              animate={reduce ? undefined : { cx: [x, x + Math.round((rand(i + ci) - 0.5) * 140) / 10, x], cy: [y, y + Math.round((rand(i * 3 + ci) - 0.5) * 100) / 10, y] }}
              transition={{ duration: 6 + Math.round(rand(i) * 40) / 10, repeat: Infinity, ease: "easeInOut" }}
            />
          );
        }),
      )}
      {clusters.map((c) => (
        <text key={c.label} x={c.cx} y={c.cy + 62} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="#eeeae2" opacity={0.45}>
          {c.label}
        </text>
      ))}
      <path d="M120 90 Q 230 40 330 70 M330 70 Q 300 150 250 190 M250 190 Q 150 170 120 90" fill="none" stroke="#eeeae2" strokeOpacity="0.12" strokeDasharray="3 5" />
    </svg>
  );
}

export function Skills() {
  const reduce = useReducedMotion();
  return (
    <section id="skills" data-theme="bone" className="relative bg-bone pb-44 pt-28 text-graphite md:pb-60 md:pt-40">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow label="Capabilities" className="mb-6 text-mist" />
            <SplitText as="h2" text="The toolkit" className="block font-serif text-[clamp(3rem,7vw,6.5rem)] font-[350] leading-[0.92] tracking-[-0.03em]" />
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-graphite/70">
            Testing is the craft I practise every day. AI is the toolkit I keep adding to, and where the two overlap is where I want to work.
          </p>
        </div>

        <ul className="mt-14 grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-3 md:grid-cols-6 md:gap-4">
          {skills.map((g, i) => {
            const L = layout[i % layout.length];
            return (
              <motion.li
                key={g.category}
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.9, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                }}
                className={`group relative flex flex-col overflow-hidden rounded-[1.5rem] p-6 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 md:p-8 ${L.span} ${L.skin}`}
              >
                {/* pointer spotlight */}
                <span
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "radial-gradient(260px circle at var(--mx) var(--my), rgba(255,255,255,0.14), transparent 70%)" }}
                  aria-hidden
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-3xl font-[400] leading-none tracking-[-0.02em] md:text-[2.4rem]">{g.category}</h3>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">{g.note}</p>
                  </div>
                  <span className="font-mono text-[11px] opacity-50">0{i + 1}</span>
                </div>

                {L.feature && (
                  <div className="relative my-6 min-h-[180px] flex-1">
                    <EmbeddingField />
                  </div>
                )}

                <ul className="relative mt-auto flex flex-wrap gap-1.5 pt-8">
                  {g.items.map((s) => (
                    <li key={s} className={`rounded-full px-3.5 py-1.5 text-[13px] ring-1 ring-inset ${L.chip}`}>
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
