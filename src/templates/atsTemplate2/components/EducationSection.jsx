import { memo } from 'react'
import styles from '../ATSTemplate.module.css'
import { formatDateRange } from '../../../utils/formatters'

const EducationSection = memo(({ education = [] }) => {
  if (education.length === 0) return null

  return (
    <section className={styles.resumeSection}>
      <h3 className={styles.resumeSectionTitle}>EDUCATION</h3>
      <div>
        {education.map((edu, index) => (
          <article key={index} className={styles.resumeItem}>
            <header className={styles.resumeItemHeader}>
              <h4 className={styles.resumeItemTitle}>{edu.degree}</h4>
              <span className={styles.resumeItemDate}>
                {formatDateRange(edu.startDate, edu.endDate)}
              </span>
            </header>
            <div className={styles.resumeItemSubtitle}>
              {[edu.school, edu.location].filter(Boolean).join(' — ')}
            </div>
            {edu.gpa && (
              <div className={styles.resumeItemDetail}>GPA: {edu.gpa}</div>
            )}
            {edu.courses && (
              <div className={styles.resumeItemDetail}>
                Courses: {edu.courses}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
})

EducationSection.displayName = 'EducationSection'

export default EducationSection
