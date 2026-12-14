import useResume from '../../context/resumeContext'
import { linkProps } from './linkProps'

const FIELDS = [
  {
    name: 'fullName',
    label: 'Full Name',
    placeholder: 'e.g. John Smith',
    autoComplete: 'name',
  },
  {
    name: 'jobTitle',
    label: 'Job Title',
    placeholder: 'e.g. Software Engineer',
    autoComplete: 'organization-title',
  },
  {
    name: 'email',
    label: 'Email',
    placeholder: 'e.g. john@example.com',
    type: 'email',
    autoComplete: 'email',
  },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  { name: 'location', label: 'Location', placeholder: 'e.g. New York, NY' },
  {
    name: 'linkedin',
    label: 'LinkedIn',
    placeholder: 'e.g. linkedin.com/in/johnsmith',
    autoComplete: 'url',
    ...linkProps,
  },
  {
    name: 'github',
    label: 'GitHub',
    placeholder: 'e.g. github.com/johnsmith',
    autoComplete: 'url',
    ...linkProps,
  },
  {
    name: 'website',
    label: 'Website',
    placeholder: 'e.g. johnsmith.com',
    autoComplete: 'url',
    ...linkProps,
  },
]

export default function PersonalInfo() {
  const { resumeData, setResumeData } = useResume()
  const { personalInfo } = resumeData

  const handleUpdate = (field, value) => {
    setResumeData({
      ...resumeData,
      personalInfo: { ...personalInfo, [field]: value },
    })
  }

  return (
    <div className="formSection">
      {FIELDS.map(({ name, label, ...props }) => (
        <div key={name} className="formGroup">
          <label htmlFor={name}>{label}</label>
          <input
            type="text"
            {...props}
            id={name}
            value={personalInfo[name] || ''}
            onChange={e => handleUpdate(name, e.target.value)}
          />
        </div>
      ))}
    </div>
  )
}
