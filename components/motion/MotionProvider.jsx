'use client';
import React from 'react';
import { MotionConfig } from 'motion/react';

// reducedMotion="user" drops transform animations for people who ask for it, with no SSR/hydration mismatch
export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
