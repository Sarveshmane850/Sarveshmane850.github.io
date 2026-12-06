"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { about, site } from "@/content/site";
import { Eyebrow } from "./ui/Eyebrow";
import { Reveal } from "./ui/Reveal";

function Word({ word, accent, progress, range }: { word: string; accent: boolean; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className={accent ? "italic text-cobalt" : undefined}>
      {word}{" "}
    </motion.span>
  );
}

/** Statement whose words light up as you scroll through it. */
function ScrollStatement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = about.statement.flatMap((c) => c.text.split(" ").map((w) => ({ w, accent: c.accent })));
  return (
    <p ref={ref} className="font-serif text-[clamp(2.2rem,5.2vw,4.8rem)] font-[350] leading-[1.04] tracking-[-0.025em]">
      {words.map((x, i) => (
        <Word key={i} word={x.w} accent={x.accent} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

/** Portrait card that tilts toward the pointer. */
function Portrait() {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 15 });
  const sry = useSpring(ry, { stiffness: 150, damping: 15 });
  return (
    <div style={{ perspective: 900 }}>
      <motion.figure
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          ry.set(((e.clientX - r.left) / r.width - 0.5) * 12);
          rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
        style={{ rotateX: srx, rotateY: sry }}
        className="relative aspect-[4/5] w-full max-w-sm -rotate-2 overflow-hidden rounded-[1.5rem] bg-cobalt text-bone shadow-[0_40px_80px_-40px_rgba(16,16,18,0.6)]"
      >
        {site.portrait ? (
          <>
            <Image src={site.portrait} alt={`Portrait of ${site.name}`} fill priority={false} sizes="(min-width: 1024px) 30vw, 90vw" className="object-cover object-top" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-graphite/80 via-graphite/30 to-transparent p-5 pt-16">
              <p className="font-serif text-2xl italic leading-none">{site.name}</p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-bone/75">{site.location}</p>
            </div>
          </>
        ) : (
          <div className="grain relative flex h-full flex-col justify-between p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-bone/70">Portrait</span>
            <span className="font-serif text-7xl font-[350] italic leading-[0.95]">
              your
              <br />
              photo
              <br />
              <span className="text-signal-soft">here.</span>
            </span>
            <span className="font-mono text-[10px] leading-relaxed text-bone/70">
              /public/portrait.jpg
              <br />→ site.portrait
            </span>
          </div>
        )}
      </motion.figure>
    </div>
  );
}

export function About() {
  return (
    <section id="about" data-theme="bone" className="relative bg-bone text-graphite">
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
        <Eyebrow label="About" className="mb-10 text-mist" />
        <div className="max-w-6xl">
          <ScrollStatement />
        </div>

        <div className="mt-20 grid grid-cols-1 items-start gap-14 md:mt-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Portrait />
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6">
            <ul className="border-t border-graphite/15">
              {about.columns.map((c, i) => (
                <Reveal as="li" key={c.title} delay={i * 0.06} className="group relative grid grid-cols-12 gap-4 border-b border-graphite/15 py-7">
                  <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-cobalt transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
                  <span className="col-span-2 pt-2 font-mono text-[11px] text-mist">0{i + 1}</span>
                  <h3 className="col-span-10 font-serif text-3xl font-[400] leading-tight transition-[font-style] md:col-span-4 md:text-[2rem]">
                    <span className="transition-colors duration-500 group-hover:text-cobalt">{c.title}</span>
                  </h3>
                  <p className="col-span-10 col-start-3 text-[15px] leading-relaxed text-graphite/70 md:col-span-6 md:col-start-auto">{c.body}</p>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.1}>
              <dl className="mt-10 flex flex-wrap gap-2">
                {about.facts.map((f) => (
                  <div key={f.label} className="rounded-full bg-paper px-4 py-2.5 text-sm">
                    <dt className="inline font-mono text-[10px] uppercase tracking-[0.14em] text-mist">{f.label}</dt>
                    <dd className="ml-2 inline font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
