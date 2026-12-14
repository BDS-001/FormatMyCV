import { memo } from 'react'
import styles from '../ModernTemplate.module.css'
import { formatDateRange } from '../../../utils/formatters'

const EducationSection = memo(({ education = [] }) => {
  if (education.length === 0) return null

  return (
    <div className={styles.resumeSection}>
      <h3 className={styles.resumeSectionTitle}>EDUCATION</h3>
      <div>
        {education.map((edu, index) => (
          <div key={index} className={styles.resumeItem}>
            <div className={styles.resumeItemHeader}>
              {edu.degree && (
                <h4 className={styles.resumeItemTitle}>{edu.degree}</h4>
              )}
              <div className={styles.resumeItemDate}>
                {formatDateRange(edu.startDate, edu.endDate)}
              </div>
            </div>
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
          </div>
        ))}
      </div>
    </div>
  )
})

EducationSection.displayName = 'EducationSection'

export default EducationSection
