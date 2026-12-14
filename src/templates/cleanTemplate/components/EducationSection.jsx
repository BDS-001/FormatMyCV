import { memo } from 'react'
import styles from '../CleanTemplate.module.css'
import { formatDateRange } from '../../../utils/formatters'

const EducationSection = memo(({ education = [] }) => {
  if (!education || education.length === 0) return null

  return (
    <section className={styles.cleanSection}>
      <h3 className={styles.cleanSectionTitle}>Education</h3>
      {education.map((edu, index) => (
        <div key={index} className={styles.cleanEducationItem}>
          <div className={styles.cleanJobHeader}>
            <h4 className={styles.cleanEducationDegree}>{edu.degree}</h4>
            <span className={styles.cleanJobDates}>
              {formatDateRange(edu.startDate, edu.endDate)}
            </span>
          </div>
          <p className={styles.cleanEducationSchool}>
            {[edu.school, edu.location].filter(Boolean).join(' — ')}
          </p>
          {(edu.gpa || edu.courses) && (
            <p className={styles.cleanEducationSchool}>
              {[
                edu.gpa && `GPA: ${edu.gpa}`,
                edu.courses && `Relevant coursework: ${edu.courses}`,
              ]
                .filter(Boolean)
                .join(' • ')}
            </p>
          )}
        </div>
      ))}
    </section>
  )
})

EducationSection.displayName = 'EducationSection'

export default EducationSection
