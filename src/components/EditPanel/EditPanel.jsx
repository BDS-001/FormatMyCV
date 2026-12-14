import { useContext, useState } from 'react'
import { editorContext } from '../../context/editContext'
import { SECTIONS } from '../../data/sections'
import PersonalInfo from '../Form/PersonalInfo'
import Summary from '../Form/Summary'
import Education from '../Form/Education'
import WorkExperience from '../Form/WorkExperience'
import Skills from '../Form/Skills'
import Projects from '../Form/Projects'
import AccentColor from '../Form/AccentColor'
import SidePanel from '../SidePanel/SidePanel'

const FORMS = {
  personal: PersonalInfo,
  summary: Summary,
  education: Education,
  experience: WorkExperience,
  skills: Skills,
  projects: Projects,
  accentColor: AccentColor,
}

export default function EditPanel() {
  const { activeSection, isEditPanelOpen, closeEditPanel } =
    useContext(editorContext)

  const [shown, setShown] = useState(activeSection)
  if (activeSection && activeSection !== shown) setShown(activeSection)

  const Form = FORMS[shown]
  const title = SECTIONS.find(section => section.id === shown)?.label

  return (
    <SidePanel
      id="edit-panel"
      side="left"
      title={title ?? 'Editor'}
      isOpen={isEditPanelOpen}
      onClose={closeEditPanel}
    >
      {Form && <Form key={shown} />}
    </SidePanel>
  )
}
