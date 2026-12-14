import { useCallback, useEffect, useRef } from 'react'
import styles from './SidePanel.module.css'

export default function SidePanel({
  id,
  side,
  title,
  isOpen,
  onClose,
  bodyClassName = '',
  children,
}) {
  const panelRef = useRef(null)
  const headingRef = useRef(null)
  const returnFocusRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    const focused = document.activeElement
    if (!panelRef.current.contains(focused)) returnFocusRef.current = focused
    headingRef.current.focus({ preventScroll: true })
  }, [isOpen, title])

  const close = useCallback(() => {
    onClose()
    returnFocusRef.current?.focus()
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = event => {
      if (event.key !== 'Escape' || document.querySelector('dialog[open]'))
        return
      close()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, close])

  return (
    <aside
      ref={panelRef}
      id={id}
      className={`${styles.panel} ${styles[side]} ${isOpen ? styles.open : ''} noPrint`}
      aria-labelledby={`${id}-title`}
      {...(isOpen ? {} : { inert: '' })}
    >
      <div className={styles.header}>
        <h2 id={`${id}-title`} ref={headingRef} tabIndex={-1}>
          {title}
        </h2>
        <button
          type="button"
          className={styles.closeButton}
          onClick={close}
          aria-label={`Close ${title} panel`}
        >
          ×
        </button>
      </div>
      <div className={`${styles.body} ${bodyClassName}`}>{children}</div>
    </aside>
  )
}
