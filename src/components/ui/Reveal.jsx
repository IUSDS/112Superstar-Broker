import { useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/cn.js'

/**
 * Scroll-reveal wrapper (design classes `.reveal` / `.visible`). Elements fade up
 * the first time they enter the viewport. The `motion` class that enables the
 * effect is set on <html> by an inline script before first paint, and only when
 * the visitor has not requested reduced motion (see index.html).
 */
let observer
const callbacks = new WeakMap()

function observe(element, onVisible) {
  if (typeof IntersectionObserver === 'undefined') {
    onVisible()
    return () => {}
  }
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        callbacks.get(entry.target)?.()
        callbacks.delete(entry.target)
      }
    },
    { threshold: 0.08 },
  )
  callbacks.set(element, onVisible)
  observer.observe(element)
  return () => {
    observer.unobserve(element)
    callbacks.delete(element)
  }
}

export function Reveal({ as: Tag = 'div', className, children, ...props }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => observe(ref.current, () => setVisible(true)), [])

  return (
    <Tag ref={ref} className={cn(className, 'reveal', visible && 'visible')} {...props}>
      {children}
    </Tag>
  )
}
