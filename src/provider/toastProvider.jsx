import { useState, useCallback, useMemo, useRef } from 'react'
import Toast from '../components/Toast/Toast'
import { toastContext } from '../context/toastContext'

export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const nextId = useRef(0)

  const showToast = useCallback((message, type = 'success') => {
    nextId.current += 1
    setToast({ id: nextId.current, message, type })
  }, [])

  const hideToast = useCallback(() => setToast(null), [])
  const value = useMemo(() => ({ showToast }), [showToast])

  const renderToast = isError =>
    toast &&
    (toast.type === 'error') === isError && (
      <Toast
        key={toast.id}
        message={toast.message}
        type={toast.type}
        onClose={hideToast}
      />
    )

  return (
    <toastContext.Provider value={value}>
      {children}
      <div role="status" className="noPrint">
        {renderToast(false)}
      </div>
      <div role="alert" className="noPrint">
        {renderToast(true)}
      </div>
    </toastContext.Provider>
  )
}
