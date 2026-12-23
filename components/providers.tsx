'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * Respects the visitor's "reduce motion" setting for every animation on the page.
 * With reducedMotion="user", transform and layout animations are skipped
 * while opacity changes still run.
 */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
