import { memo } from 'react'
import styles from '../ModernTemplate.module.css'
import {
  stripProtocol,
  formatDateRange,
  hrefFor,
} from '../../../utils/formatters'
import BulletedText from '../../../components/BulletedText'

const ExperienceSection = memo(({ experience = [] }) => {
  if (experience.length === 0) return null

  return (
    <div className={styles.resumeSection}>
      <h3 className={styles.resumeSectionTitle}>EXPERIENCE</h3>
      <div>
        {experience.map((exp, index) => (
          <div key={index} className={styles.resumeItem}>
            <div className={styles.resumeItemHeader}>
              {exp.position && (
                <h4 className={styles.resumeItemTitle}>{exp.position}</h4>
              )}
              <div className={styles.resumeItemDate}>
                {formatDateRange(exp.startDate, exp.endDate)}
              </div>
            </div>
            <div className={styles.resumeItemSubtitle}>
              {[exp.company, exp.location].filter(Boolean).join(' | ')}
            </div>
            {exp.link && (
              <div className={styles.resumeItemLink}>
                <a
                  href={hrefFor(exp.link)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {stripProtocol(exp.link)}
                </a>
              </div>
            )}
            <BulletedText
              text={exp.responsibilities}
              className={styles.resumeItemDescription}
              listClassName={styles.bulletPoints}
            />
          </div>
        ))}
      </div>
    </div>
  )
})

ExperienceSection.displayName = 'ExperienceSection'

export default ExperienceSection
