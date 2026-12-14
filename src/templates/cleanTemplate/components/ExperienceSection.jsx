import { memo } from 'react'
import {
  stripProtocol,
  formatDateRange,
  hrefFor,
} from '../../../utils/formatters'
import styles from '../CleanTemplate.module.css'
import BulletedText from '../../../components/BulletedText'

const ExperienceSection = memo(({ experience = [] }) => {
  if (!experience || experience.length === 0) return null

  return (
    <section className={styles.cleanSection}>
      <h3 className={styles.cleanSectionTitle}>Experience</h3>
      {experience.map((job, index) => (
        <div key={index} className={styles.cleanExperienceItem}>
          <div className={styles.cleanJobHeader}>
            <div>
              {job.position && (
                <h4 className={styles.cleanJobTitle}>{job.position}</h4>
              )}
              <p className={styles.cleanJobCompany}>
                {[job.company, job.location].filter(Boolean).join(' — ')}
                {job.link && (
                  <>
                    {(job.company || job.location) && ' • '}
                    <a
                      href={hrefFor(job.link)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {stripProtocol(job.link)}
                    </a>
                  </>
                )}
              </p>
            </div>
            <div className={styles.cleanJobDates}>
              {formatDateRange(job.startDate, job.endDate)}
            </div>
          </div>
          {job.responsibilities && (
            <BulletedText
              text={job.responsibilities}
              className={styles.cleanJobDescription}
              listClassName={styles.cleanBullets}
            />
          )}
        </div>
      ))}
    </section>
  )
})

ExperienceSection.displayName = 'ExperienceSection'

export default ExperienceSection
