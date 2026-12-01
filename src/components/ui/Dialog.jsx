import { useEffect, useRef } from 'react'

/**
 * Native modal <dialog> (focus trap, Esc, top layer for free) driven by `open`.
 * Closes on the × button, Esc, or a click on the backdrop.
 */
export function Dialog({ open, onClose, id, className, labelledBy, label, closeLabel = 'Close', children }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const closeOnBackdrop = (event) => {
    const dialog = ref.current
    if (event.target !== dialog) return
    const r = dialog.getBoundingClientRect()
    const outside = event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom
    if (outside) dialog.close()
  }

  return (
    <dialog
      ref={ref}
      id={id}
      className={className}
      aria-labelledby={labelledBy}
      aria-label={label}
      onClose={onClose}
      onClick={closeOnBackdrop}
    >
      <button className="close" type="button" aria-label={closeLabel} onClick={() => ref.current.close()}>
        ×
      </button>
      {children}
    </dialog>
  )
}
