import { useEffect, useRef, useState } from 'react'
import styles from './Toast.module.css'

const Toast = ({ message, type = 'success', onClose }) => {
  const [paused, setPaused] = useState(false)
  const returnFocusRef = useRef(null)

  useEffect(() => {
    if (type === 'error' || paused) return
    const timer = setTimeout(onClose, 5000)
    return () => clearTimeout(timer)
  }, [type, paused, onClose])

  const dismiss = () => {
    onClose()
    returnFocusRef.current?.focus()
  }

  return (
    <div
      className={`${styles.toast} ${type === 'error' ? styles.toastError : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={e => {
        returnFocusRef.current = e.relatedTarget
        setPaused(true)
      }}
      onBlur={() => setPaused(false)}
    >
      <span className={styles.toastMessage}>{message}</span>
      <button
        type="button"
        className={styles.toastClose}
        onClick={dismiss}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  )
}

export default Toast
