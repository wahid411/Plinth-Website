'use client'

import { useEffect, useState } from 'react'

/**
 * Tracks an element's rendered width so SVG charts can draw in real pixels
 * (keeps axis text at a constant size on every screen).
 * Pass `ref` to the element you want to measure.
 */
export function useElementWidth(fallback = 640) {
  const [node, setNode] = useState<HTMLElement | null>(null)
  const [width, setWidth] = useState(fallback)

  useEffect(() => {
    if (!node) return
    const update = () => setWidth(Math.round(node.getBoundingClientRect().width) || fallback)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(node)
    return () => observer.disconnect()
  }, [node, fallback])

  return { ref: setNode, width }
}
