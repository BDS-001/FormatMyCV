import { memo } from 'react'
import styles from '../CleanTemplate.module.css'
import { stripProtocol, hrefFor } from '../../../utils/formatters'
import BulletedText from '../../../components/BulletedText'

const ProjectsSection = memo(({ projects = [] }) => {
  if (!projects || projects.length === 0) return null

  return (
    <section className={styles.cleanSection}>
      <h3 className={styles.cleanSectionTitle}>Projects</h3>
      {projects.map((project, index) => (
        <div key={index} className={styles.cleanProjectItem}>
          <div className={styles.cleanJobHeader}>
            <h4 className={styles.cleanProjectName}>{project.title}</h4>
            {project.link && (
              <span className={styles.cleanJobCompany}>
                <a
                  href={hrefFor(project.link)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {stripProtocol(project.link)}
                </a>
              </span>
            )}
          </div>
          {project.description && (
            <BulletedText
              text={project.description}
              className={styles.cleanProjectDescription}
              listClassName={styles.cleanBullets}
            />
          )}
        </div>
      ))}
    </section>
  )
})

ProjectsSection.displayName = 'ProjectsSection'

export default ProjectsSection
