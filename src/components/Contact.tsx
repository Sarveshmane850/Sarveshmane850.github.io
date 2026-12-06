"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { contact, isPlaceholder, mailto, site } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { Eyebrow } from "./ui/Eyebrow";
import { Magnetic } from "./ui/Magnetic";
import { Reveal } from "./ui/Reveal";
import { SplitText } from "./ui/SplitText";

export function Contact() {
  const [copied, setCopied] = useState<"idle" | "copied" | "failed">("idle");
  // A soft light that follows the pointer across the section.
  const lx = useMotionValue(-400);
  const ly = useMotionValue(-400);
  const sx = useSpring(lx, { stiffness: 60, damping: 20 });
  const sy = useSpring(ly, { stiffness: 60, damping: 20 });

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied("copied");
    } catch {
      setCopied("failed");
    }
    setTimeout(() => setCopied("idle"), 2400);
  }

  // Until real links are set, socials point to the platform home so nothing is broken.
  const socials = [
    { label: "Email", value: site.email, href: mailto(), icon: Mail, external: false },
    {
      label: "LinkedIn",
      value: isPlaceholder(site.linkedin) ? "[YOUR LINKEDIN]" : site.name,
      href: isPlaceholder(site.linkedin) ? "https://www.linkedin.com/" : site.linkedin,
      icon: LinkedinIcon,
      external: true,
    },
    {
      label: "GitHub",
      value: isPlaceholder(site.github) ? "[YOUR GITHUB]" : "@" + site.github.replace(/^https?:\/\/(www\.)?github\.com\//, "").replace(/\/$/, ""),
      href: isPlaceholder(site.github) ? "https://github.com/" : site.github,
      icon: GithubIcon,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      data-theme="cobalt"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        lx.set(e.clientX - r.left);
        ly.set(e.clientY - r.top);
      }}
      className="grain relative z-30 -mt-10 overflow-hidden rounded-t-[2.25rem] bg-cobalt text-bone"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6d80ff] opacity-50 blur-[110px]"
        style={{ left: sx, top: sy }}
      />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-20 pt-24 md:px-10 md:pt-32">
        <Eyebrow label="Contact" className="mb-8 text-bone/75" />
        <h2 className="font-serif text-[clamp(3rem,9vw,9rem)] font-[330] leading-[0.92] tracking-[-0.04em]">
          {contact.headline.map((line, i) => (
            <SplitText key={line} text={line} delay={i * 0.12} className={`block ${i === 2 ? "italic text-signal-soft" : ""}`} />
          ))}
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-12 md:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-bone/85 md:text-[17px]">{contact.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a href={mailto()} className="group inline-flex items-center gap-2 rounded-full bg-bone px-7 py-4 text-sm font-medium text-graphite transition-colors hover:bg-signal hover:text-bone">
                  Start a conversation
                  <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:rotate-45" />
                </a>
              </Magnetic>
              <button type="button" onClick={copy} className="inline-flex items-center gap-2 rounded-full px-5 py-4 text-sm ring-1 ring-inset ring-bone/40 transition-colors hover:bg-bone/10 hover:ring-bone" aria-live="polite">
                {copied === "copied" ? <Check size={15} /> : <Copy size={15} />}
                {copied === "copied" ? "Copied" : copied === "failed" ? site.email : "Copy email"}
              </button>
            </div>
          </Reveal>

          <ul className="lg:col-span-7">
            {socials.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 0.06} className="list-none border-t border-bone/25 last:border-b">
                <a href={s.href} {...(s.external ? { target: "_blank", rel: "noreferrer" } : {})} className="group flex items-center justify-between gap-3 py-6 sm:gap-4">
                  <span className="flex min-w-0 items-center gap-3 sm:gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center sm:h-11 sm:w-11 justify-center rounded-full ring-1 ring-inset ring-bone/30 transition-all duration-500 group-hover:bg-bone group-hover:text-cobalt group-hover:ring-bone">
                      <s.icon size={16} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-bone/65">{s.label}</span>
                      <span className="block break-words font-serif text-[1.05rem] font-[380] transition-transform duration-500 [overflow-wrap:anywhere] min-[400px]:text-xl group-hover:translate-x-2 sm:text-2xl md:text-3xl">{s.value}</span>
                    </span>
                  </span>
                  <span className="relative h-6 w-6 shrink-0 overflow-hidden">
                    <ArrowUpRight className="absolute inset-0 transition-transform duration-500 group-hover:-translate-y-6 group-hover:translate-x-6" size={24} />
                    <ArrowUpRight className="absolute inset-0 -translate-x-6 translate-y-6 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" size={24} />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
