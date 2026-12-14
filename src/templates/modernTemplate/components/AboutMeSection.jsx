import { memo } from 'react'
import styles from '../ModernTemplate.module.css'

const AboutMeSection = memo(({ summary }) => {
  if (!summary) return null

  return (
    <div className={styles.sidebarSection}>
      <h3 className={styles.sidebarSectionTitle}>About Me</h3>
      <div className={styles.sidebarSectionContent}>{summary}</div>
    </div>
  )
})

AboutMeSection.displayName = 'AboutMeSection'

export default AboutMeSection
