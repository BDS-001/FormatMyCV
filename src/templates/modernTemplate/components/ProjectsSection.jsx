import { memo } from 'react'
import { stripProtocol, hrefFor } from '../../../utils/formatters'
import styles from '../ModernTemplate.module.css'
import BulletedText from '../../../components/BulletedText'

const ProjectsSection = memo(({ projects = [] }) => {
  if (projects.length === 0) return null

  return (
    <div className={styles.resumeSection}>
      <h3 className={styles.resumeSectionTitle}>PROJECTS</h3>
      <div>
        {projects.map((project, index) => (
          <div key={index} className={styles.resumeItem}>
            <div className={styles.resumeItemHeader}>
              {project.title && (
                <h4 className={styles.resumeItemTitle}>{project.title}</h4>
              )}
              {project.link && (
                <div className={styles.resumeItemLink}>
                  <a
                    href={hrefFor(project.link)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {stripProtocol(project.link)}
                  </a>
                </div>
              )}
            </div>
            <BulletedText
              text={project.description}
              className={styles.resumeItemDescription}
              listClassName={styles.bulletPoints}
            />
          </div>
        ))}
      </div>
    </div>
  )
})

ProjectsSection.displayName = 'ProjectsSection'

export default ProjectsSection
