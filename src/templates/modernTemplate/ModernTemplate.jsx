import styles from './ModernTemplate.module.css'
import ResumeSidebar from './components/ResumeSidebar'
import ResumeMain from './components/ResumeMain'
import { readableTextOn } from '../../utils/color'

export default function ModernTemplate({ resumeData, accentColor = '' }) {
  const templateAccentColor = accentColor || '#57372c'

  return (
    <div
      className={styles.modernContent}
      style={{
        '--accent-color': templateAccentColor,
        '--sidebar-text': readableTextOn(templateAccentColor),
        '--accent-color-light': `${templateAccentColor}1a`,
        '--accent-color-border': `${templateAccentColor}4d`,
      }}
    >
      <ResumeSidebar resumeData={resumeData} />
      <ResumeMain resumeData={resumeData} />
    </div>
  )
}
