"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Provides reduced-motion-aware LazyMotion context using domAnimation
 * to keep client animation bundles minimal.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}
