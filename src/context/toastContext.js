import { useContext, createContext } from 'react'

export const toastContext = createContext(null)

export function useToast() {
  const context = useContext(toastContext)
  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return context
}
