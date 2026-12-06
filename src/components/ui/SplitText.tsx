"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ElementType } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Animate immediately (hero) instead of on scroll. */
  immediate?: boolean;
};

/** Staggered word-by-word rise, each word masked by its own line box. */
export function SplitText({ text, as: Tag = "span", className, delay = 0, stagger = 0.06, immediate }: Props) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const animateProps = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        className="inline"
        initial="hidden"
        {...animateProps}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
      >
        {words.map((w, i) => (
          // A real space between word boxes, so long lines can wrap on narrow screens.
          <span key={i}>
            <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
              <motion.span
                className="inline-block will-change-transform"
                variants={{
                  hidden: { y: "110%" },
                  show: { y: "0%", transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] } },
                }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
