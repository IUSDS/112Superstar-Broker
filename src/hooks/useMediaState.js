import { useSyncExternalStore } from 'react'

const REDUCED = '(prefers-reduced-motion: reduce)'

function subscribeReduced(callback) {
  const query = window.matchMedia(REDUCED)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

/** True when the visitor asked the OS for reduced motion. Server render assumes true (no video/motion). */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => true,
  )
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia(REDUCED).matches
}

function subscribeScroll(callback) {
  window.addEventListener('scroll', callback, { passive: true })
  return () => window.removeEventListener('scroll', callback)
}

/** True once the page has scrolled past `offset` px (solid header state). */
export function useScrolledPast(offset) {
  return useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > offset,
    () => false,
  )
}
