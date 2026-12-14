import { useEffect, useId, useRef } from 'react'
import styles from './ConfirmationModal.module.css'

const ConfirmationModal = ({
  isOpen,
  onConfirm,
  onCancel,
  message,
  confirmLabel = 'Confirm',
  title = 'Confirm action',
}) => {
  const dialogRef = useRef(null)
  const id = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && !dialog.open) dialog.showModal()
    else if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.modalContent} noPrint`}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-desc`}
      onClose={onCancel}
    >
      <div className={styles.modalHeader}>
        <h2 id={`${id}-title`} className={styles.modalTitle}>
          {title}
        </h2>
      </div>

      <p id={`${id}-desc`} className={styles.modalBody}>
        {message}
      </p>

      <div className={styles.modalButtons}>
        <button
          type="button"
          className={`${styles.modalBtn} ${styles.cancelButton}`}
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="button"
          className={`${styles.modalBtn} ${styles.confirmButton}`}
          onClick={onConfirm}
        >
          {confirmLabel}
        </button>
      </div>
    </dialog>
  )
}

export default ConfirmationModal
