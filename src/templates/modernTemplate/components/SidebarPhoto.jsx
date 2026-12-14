import { useMemo, memo } from 'react'
import styles from '../ModernTemplate.module.css'

const SidebarPhoto = memo(({ personalInfo }) => {
  const initials = useMemo(() => {
    const parts = (personalInfo?.fullName || '').split(/\s+/).filter(Boolean)
    const letters =
      parts.length >= 2
        ? parts[0][0] + parts.at(-1)[0]
        : (parts[0] || '').slice(0, 2)
    return letters.toUpperCase()
  }, [personalInfo?.fullName])

  return (
    <div className={styles.sidebarPhoto} aria-hidden="true">
      <div className={styles.sidebarPhotoPlaceholder}>{initials}</div>
    </div>
  )
})

SidebarPhoto.displayName = 'SidebarPhoto'

export default SidebarPhoto
