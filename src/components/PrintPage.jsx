import { useRef, useState, useContext, useEffect, useLayoutEffect } from 'react'
import ModernTemplate from '../templates/modernTemplate/ModernTemplate'
import CleanTemplate from '../templates/cleanTemplate/CleanTemplate'
import AtsTemplate from '../templates/atsTemplate/AtsTemplate'
import ATSTemplate2 from '../templates/atsTemplate2/ATSTemplate'
import styles from './PrintPage.module.css'
import Header from './Header/Header'
import { editorContext } from '../context/editContext'
import EditPanel from './EditPanel/EditPanel'
import TemplateSelector from './TemplateSelector/TemplateSelector'
import ConfirmationModal from './ConfirmationModal/ConfirmationModal'
import JsonPanel from './JsonPanel/JsonPanel'
import CutoffIndicator from './CutoffIndicator/CutoffIndicator'
import useResume from '../context/resumeContext'

function PrintPageContent() {
  const {
    resumeData,
    accentColor,
    accentColorEnabled,
    currentTemplate: template,
    setCurrentTemplate: setTemplate,
    loadExample,
  } = useResume()
  const [showExampleModal, setShowExampleModal] = useState(false)
  const {
    activeSection,
    showModal,
    isJsonPanelOpen,
    handleSectionClick,
    handleClearClick,
    handleConfirmClear,
    handleCancelClear,
    handleJsonSettingsClick,
    closeJsonPanel,
  } = useContext(editorContext)

  const finalAccentColor = accentColorEnabled ? accentColor : ''

  const headerRef = useRef(null)

  useLayoutEffect(() => {
    const setHeaderHeight = () => {
      const h = headerRef.current ? headerRef.current.offsetHeight : 0
      document.documentElement.style.setProperty('--header-height', `${h}px`)
    }
    setHeaderHeight()
    window.addEventListener('resize', setHeaderHeight)
    return () => window.removeEventListener('resize', setHeaderHeight)
  }, [])

  const fullName = resumeData.personalInfo.fullName.trim()
  useEffect(() => {
    const originalTitle = document.title
    const setTitle = () => {
      if (fullName) document.title = `${fullName} Resume`
    }
    const restoreTitle = () => {
      document.title = originalTitle
    }
    window.addEventListener('beforeprint', setTitle)
    window.addEventListener('afterprint', restoreTitle)
    return () => {
      window.removeEventListener('beforeprint', setTitle)
      window.removeEventListener('afterprint', restoreTitle)
    }
  }, [fullName])

  return (
    <>
      <div ref={headerRef} className={`${styles.headerWrapper} noPrint`}>
        <Header
          activeSection={activeSection}
          isJsonPanelOpen={isJsonPanelOpen}
          onSectionClick={handleSectionClick}
          onLoadExampleClick={() => setShowExampleModal(true)}
          onClearClick={handleClearClick}
          onJsonSettingsClick={handleJsonSettingsClick}
        />
      </div>
      <main className={styles.printPageWrapper}>
        <EditPanel />
        <JsonPanel isOpen={isJsonPanelOpen} onClose={closeJsonPanel} />
        <div className={`${styles.printControls} noPrint`}>
          <TemplateSelector
            value={template}
            onChange={e => setTemplate(e.target.value)}
          />
          <button
            type="button"
            onClick={() => window.print()}
            className="btn download icon"
          >
            Print / Save PDF
          </button>
        </div>
        <div className={styles.mainContent}>
          <div className={styles.previewScroller}>
            <div className={styles.preview}>
              {template === 'modern' && (
                <ModernTemplate
                  resumeData={resumeData}
                  accentColor={finalAccentColor}
                />
              )}
              {template === 'ats' && (
                <AtsTemplate
                  resumeData={resumeData}
                  accentColor={finalAccentColor}
                />
              )}
              {template === 'ats2' && (
                <ATSTemplate2
                  resumeData={resumeData}
                  accentColor={finalAccentColor}
                />
              )}
              {template === 'clean' && (
                <CleanTemplate
                  resumeData={resumeData}
                  accentColor={finalAccentColor}
                />
              )}
              <CutoffIndicator />
            </div>
          </div>
        </div>
      </main>

      <ConfirmationModal
        isOpen={showExampleModal}
        onConfirm={() => {
          loadExample()
          setShowExampleModal(false)
        }}
        onCancel={() => setShowExampleModal(false)}
        confirmLabel="Load example"
        message="Load the example resume? This replaces your current form data."
      />

      <ConfirmationModal
        isOpen={showModal}
        onConfirm={handleConfirmClear}
        onCancel={handleCancelClear}
        confirmLabel="Clear resume"
        message="Are you sure you want to clear all form data? This action cannot be undone."
      />
    </>
  )
}

export default function PrintPage() {
  return <PrintPageContent />
}
