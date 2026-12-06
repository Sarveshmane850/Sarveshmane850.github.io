"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ElementType } from "react";

const GLYPHS = "abcdefghijklmnopqrstuvwxyz<>/{}[]=+*#%01";

/** Text that "decodes" from random glyphs into the real words when it scrolls into view. */
export function ScrambleText({ text, as: Tag = "span", className }: { text: string; as?: ElementType; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [out, setOut] = useState(text);
  const [started, setStarted] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!inView || reduce) return;
    setStarted(true);
    let frame = 0;
    const total = 28;
    const id = setInterval(() => {
      frame++;
      const revealed = Math.floor((frame / total) * text.length);
      setOut(
        text
          .split("")
          .map((c, i) => (c === " " || i < revealed ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (frame >= total) {
        clearInterval(id);
        setOut(text);
      }
    }, 38);
    return () => clearInterval(id);
  }, [inView, reduce, text]);

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className={mounted && !started && !reduce ? "opacity-0" : "opacity-100 transition-opacity duration-300"}>
        {out}
      </span>
    </Tag>
  );
}
