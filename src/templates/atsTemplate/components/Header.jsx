import React, { memo, useMemo } from 'react'
import styles from '../AtsTemplate.module.css'
import { formatPhone, stripProtocol } from '../../../utils/formatters'

const Header = memo(({ personalInfo }) => {
  const data = useMemo(() => {
    return {
      fullName: personalInfo?.fullName,
      jobTitle: personalInfo?.jobTitle,
      email: personalInfo?.email,
      phone: personalInfo?.phone,
      location: personalInfo?.location,
      linkedin: personalInfo?.linkedin,
      github: personalInfo?.github,
      website: personalInfo?.website,
    }
  }, [personalInfo])

  const contactItems = useMemo(() => {
    const items = []
    if (data.email) items.push(data.email)
    if (data.phone) items.push(formatPhone(data.phone))
    if (data.location) items.push(data.location)
    if (data.linkedin) items.push(`LinkedIn: ${stripProtocol(data.linkedin)}`)
    if (data.github) items.push(`GitHub: ${stripProtocol(data.github)}`)
    if (data.website) items.push(`Portfolio: ${stripProtocol(data.website)}`)
    return items.filter(Boolean)
  }, [data])

  return (
    <header className={styles.uniHeader}>
      <div className={styles.uniNameRow}>
        {data.fullName && <h2 className={styles.uniName}>{data.fullName}</h2>}
        {data.jobTitle && (
          <>
            <span className={styles.uniSeparator} aria-hidden="true">
              |
            </span>
            <span className={styles.uniTitle}>{data.jobTitle}</span>
          </>
        )}
      </div>
      <div className={styles.uniContact}>
        {contactItems.map((item, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && (
              <span className={styles.uniContactDivider} aria-hidden="true">
                |
              </span>
            )}
            <span className={styles.uniContactItem}>{item}</span>
          </React.Fragment>
        ))}
      </div>
    </header>
  )
})

Header.displayName = 'Header'

export default Header
