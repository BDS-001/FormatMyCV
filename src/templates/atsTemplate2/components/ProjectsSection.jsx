import { memo } from 'react'
import styles from '../ATSTemplate.module.css'
import { stripProtocol, hrefFor } from '../../../utils/formatters'
import BulletedText from '../../../components/BulletedText'

const ProjectsSection = memo(({ projects = [] }) => {
  if (projects.length === 0) return null

  return (
    <section className={styles.resumeSection}>
      <h3 className={styles.resumeSectionTitle}>PROJECTS</h3>
      <div>
        {projects.map((project, index) => (
          <article key={index} className={styles.resumeItem}>
            <header className={styles.resumeItemHeader}>
              <h4 className={styles.resumeItemTitle}>{project.title}</h4>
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
            </header>
            <BulletedText
              text={project.description}
              className={styles.resumeItemDescription}
              listClassName={styles.bulletList}
            />
          </article>
        ))}
      </div>
    </section>
  )
})

ProjectsSection.displayName = 'ProjectsSection'

export default ProjectsSection
