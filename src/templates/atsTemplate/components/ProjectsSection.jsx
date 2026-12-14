import { memo } from 'react'
import styles from '../AtsTemplate.module.css'
import { stripProtocol, hrefFor } from '../../../utils/formatters'
import BulletedText from '../../../components/BulletedText'

const ProjectsSection = memo(({ projects = [] }) => {
  const items = projects || []
  if (items.length === 0) return null

  return (
    <section className={styles.uniSection}>
      <h3 className={styles.uniSectionTitle}>Projects</h3>
      <div>
        {items.map((p, idx) => (
          <article key={idx} className={styles.uniItem}>
            <div className={styles.uniProjectHeader}>
              <h4 className={styles.uniItemTitle}>{p.title}</h4>
              {p.link && (
                <span className={styles.uniLink}>
                  <a
                    href={hrefFor(p.link)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {stripProtocol(p.link)}
                  </a>
                </span>
              )}
            </div>
            <BulletedText
              text={p.description}
              className={styles.uniItemSub}
              listClassName={styles.uniBulletList}
            />
          </article>
        ))}
      </div>
    </section>
  )
})

ProjectsSection.displayName = 'ProjectsSection'

export default ProjectsSection
