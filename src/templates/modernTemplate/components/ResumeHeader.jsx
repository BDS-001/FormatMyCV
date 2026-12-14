import { memo } from 'react'
import styles from '../ModernTemplate.module.css'

const ResumeHeader = memo(({ personalInfo }) => {
  return (
    <div className={styles.resumeHeader}>
      {personalInfo?.fullName && (
        <h2 className={styles.resumeName}>{personalInfo.fullName}</h2>
      )}
      {personalInfo?.jobTitle && (
        <p className={styles.resumeTitle}>{personalInfo.jobTitle}</p>
      )}
    </div>
  )
})

ResumeHeader.displayName = 'ResumeHeader'

export default ResumeHeader
