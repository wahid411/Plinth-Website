'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type RingGaugeProps = {
  /** 0 to 100. */
  value: number
  size?: number
  stroke?: number
  /** Content rendered in the middle of the ring. */
  children?: ReactNode
}

export function RingGauge({ value, size = 160, stroke = 10, children }: RingGaugeProps) {
  const radius = (size - stroke) / 2
  const center = size / 2

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }} aria-hidden="true">
        <circle cx={center} cy={center} r={radius} fill="none" className="stroke-wash-deep" strokeWidth={stroke} />
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          className="stroke-accent"
          strokeWidth={stroke}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: value / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div>
    </div>
  )
}
