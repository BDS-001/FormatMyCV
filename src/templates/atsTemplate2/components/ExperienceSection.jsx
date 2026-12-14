import { memo } from 'react'
import {
  stripProtocol,
  formatDateRange,
  hrefFor,
} from '../../../utils/formatters'
import styles from '../ATSTemplate.module.css'
import BulletedText from '../../../components/BulletedText'

const ExperienceSection = memo(({ experience = [] }) => {
  if (experience.length === 0) return null

  return (
    <section className={styles.resumeSection}>
      <h3 className={styles.resumeSectionTitle}>EXPERIENCE</h3>
      <div>
        {experience.map((exp, index) => (
          <article key={index} className={styles.resumeItem}>
            <header className={styles.resumeItemHeader}>
              <h4 className={styles.resumeItemTitle}>{exp.position}</h4>
              <span className={styles.resumeItemDate}>
                {formatDateRange(exp.startDate, exp.endDate)}
              </span>
            </header>
            <div className={styles.resumeItemSubtitle}>
              {[exp.company, exp.location].filter(Boolean).join(' | ')}
              {exp.link && (
                <>
                  {(exp.company || exp.location) && ' | '}
                  <a
                    href={hrefFor(exp.link)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {stripProtocol(exp.link)}
                  </a>
                </>
              )}
            </div>
            <BulletedText
              text={exp.responsibilities}
              className={styles.resumeItemDescription}
              listClassName={styles.bulletList}
            />
          </article>
        ))}
      </div>
    </section>
  )
})

ExperienceSection.displayName = 'ExperienceSection'

export default ExperienceSection
