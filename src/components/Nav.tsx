"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

type Theme = "cobalt" | "bone" | "graphite";

const pill: Record<Theme, string> = {
  cobalt: "bg-cobalt-deep/60 text-bone ring-bone/25 shadow-[0_12px_32px_-14px_rgba(10,20,90,0.55)]",
  bone: "bg-bone/80 text-graphite ring-graphite/10 shadow-[0_12px_32px_-14px_rgba(16,16,18,0.25)]",
  graphite: "bg-[#2b2b31]/85 text-bone ring-bone/20 shadow-[0_14px_36px_-12px_rgba(0,0,0,0.9)]",
};
const cta: Record<Theme, string> = {
  cobalt: "bg-bone text-graphite",
  bone: "bg-graphite text-bone",
  graphite: "bg-bone text-graphite",
};

/** Floating glass pill that recolours itself to suit the section underneath. */
export function Nav() {
  const [theme, setTheme] = useState<Theme>("cobalt");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-theme]"));
    const update = () => {
      const probe = 40;
      const current = sections.find((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= probe && r.bottom > probe;
      });
      if (current) {
        setTheme(current.dataset.theme as Theme);
        const sec = current.closest("section[id]") as HTMLElement | null;
        const lab = document.getElementById("lab");
        const inLab = lab && lab.getBoundingClientRect().top <= probe && lab.getBoundingClientRect().bottom > probe;
        setActive(inLab ? "#lab" : sec?.id ? `#${sec.id}` : "");
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const t: Theme = open ? "graphite" : theme;

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded focus:bg-bone focus:px-3 focus:py-2 focus:text-graphite">
        Skip to content
      </a>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-3 z-50 px-3 md:top-5"
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex h-14 max-w-[1100px] items-center justify-between gap-6 rounded-full pl-5 pr-2 ring-1 ring-inset backdrop-blur-xl transition-colors duration-500 ${pill[t]}`}
        >
          <a href="#top" className="font-serif text-lg italic tracking-tight" aria-label={`${site.name}, back to top`}>
            {site.shortName}
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  aria-current={active === n.href ? "true" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] transition-opacity hover:opacity-100 ${active === n.href ? "opacity-100" : "opacity-70"}`}
                >
                  {active === n.href && (
                    <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-[color-mix(in_srgb,currentColor_12%,transparent)]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{n.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1">
            <a href="#contact" className={`group hidden items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors duration-500 sm:inline-flex ${cta[t]}`}>
              Let&apos;s talk
              <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" />
            </a>
            <button
              type="button"
              className="relative z-[60] flex h-10 w-10 items-center justify-center rounded-full md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-graphite px-6 pb-10 pt-28 text-bone md:hidden"
            initial={{ clipPath: "circle(0% at 90% 6%)" }}
            animate={{ clipPath: "circle(150% at 90% 6%)" }}
            exit={{ clipPath: "circle(0% at 90% 6%)" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-1">
              {nav.map((n, i) => (
                <li key={n.href} className="overflow-hidden">
                  <motion.a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 font-serif text-[3.4rem] font-[350] leading-[1.1]"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ delay: 0.2 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="font-mono text-xs text-signal">0{i + 1}</span>
                    {n.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-bone/55">
              {site.role} · {site.location}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
