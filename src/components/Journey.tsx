"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Award, Briefcase, Flag, GraduationCap, Sparkles, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { journey, type JourneyKind } from "@/content/site";
import { Eyebrow } from "./ui/Eyebrow";
import { Reveal } from "./ui/Reveal";
import { SplitText } from "./ui/SplitText";

const icons: Record<JourneyKind, LucideIcon> = {
  education: GraduationCap,
  experience: Briefcase,
  learning: Sparkles,
  milestone: Flag,
  certification: Award,
};
const kindLabel: Record<JourneyKind, string> = {
  education: "Education",
  experience: "Experience",
  learning: "Learning",
  milestone: "Milestone",
  certification: "Certification",
};

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="journey" data-theme="bone" className="relative z-20 -mt-10 rounded-t-[2.25rem] bg-bone text-graphite">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 pb-40 pt-24 md:px-10 md:pb-56 md:pt-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow label="Trajectory" className="mb-6 text-mist" />
            <SplitText as="h2" text="Where I've been" className="block font-serif text-[clamp(3rem,7vw,6.5rem)] font-[350] leading-[0.92] tracking-[-0.03em]" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-graphite/70">
              Work, research and study: from writing web apps to testing enterprise software, with AI growing alongside.
            </p>
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-7">
          {/* track + progress */}
          <span className="absolute bottom-2 left-[19px] top-2 w-px bg-graphite/15" aria-hidden />
          <motion.span style={{ scaleY: fill }} className="absolute bottom-2 left-[19px] top-2 w-px origin-top bg-signal" aria-hidden />

          {journey.map((item, i) => {
            const Icon = icons[item.kind];
            return (
              <Reveal as="li" key={i} delay={0.05} className="relative list-none pb-14 pl-16 last:pb-0">
                  <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-graphite text-bone">
                    <Icon size={16} />
                  </span>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
                    <span>{item.period}</span>
                    <span className="h-px w-6 bg-graphite/20" />
                    <span className="text-cobalt">{kindLabel[item.kind]}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-3xl font-[400] leading-tight tracking-[-0.02em] md:text-4xl">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-graphite/60">{item.org}</p>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-graphite/75">{item.body}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
