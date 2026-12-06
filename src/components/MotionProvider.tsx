"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Respects the visitor's "reduce motion" setting everywhere: movement is skipped,
 * content still fades in. Doing it here (not per component) keeps server and
 * browser HTML identical, which avoids hydration warnings.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
