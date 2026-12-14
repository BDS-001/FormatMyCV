import { useMemo, memo } from 'react'
import styles from '../ATSTemplate.module.css'
import { formatPhone, stripProtocol } from '../../../utils/formatters'

const ATSHeader = memo(({ personalInfo }) => {
  const headerData = useMemo(() => {
    return {
      fullName: personalInfo?.fullName,
      jobTitle: personalInfo?.jobTitle,
      email: personalInfo?.email,
      phone: personalInfo?.phone,
      location: personalInfo?.location,
      linkedin: personalInfo?.linkedin,
      website: personalInfo?.website,
      github: personalInfo?.github,
    }
  }, [personalInfo])

  const contactItems = useMemo(() => {
    const items = [
      headerData.email,
      formatPhone(headerData.phone),
      headerData.location,
      headerData.linkedin && `LinkedIn: ${stripProtocol(headerData.linkedin)}`,
      headerData.github && `GitHub: ${stripProtocol(headerData.github)}`,
      headerData.website && `Portfolio: ${stripProtocol(headerData.website)}`,
    ]
    return items.filter(Boolean)
  }, [headerData])

  return (
    <header className={styles.atsHeader}>
      <div className={styles.atsNameTitle}>
        {headerData.fullName && (
          <h2 className={styles.atsName}>{headerData.fullName}</h2>
        )}
        {headerData.jobTitle && (
          <p className={styles.atsTitle}>{headerData.jobTitle}</p>
        )}
      </div>
      <div className={styles.atsContactInfo}>
        {contactItems.map((item, index) => (
          <span key={index} className={styles.atsContactItem}>
            {item}
          </span>
        ))}
      </div>
    </header>
  )
})

ATSHeader.displayName = 'ATSHeader'

export default ATSHeader
