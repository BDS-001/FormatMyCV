import EntryList from './EntryList'
import { linkProps } from './linkProps'

const FIELDS = [
  { name: 'company', label: 'Company', placeholder: 'e.g. Google' },
  {
    name: 'link',
    label: 'Link',
    placeholder: 'e.g. company.com or case study URL',
    ...linkProps,
  },
  {
    name: 'position',
    label: 'Position',
    placeholder: 'e.g. Senior Software Engineer',
  },
  {
    name: 'location',
    label: 'Location',
    placeholder: 'e.g. Mountain View, CA',
  },
  { name: 'startDate', label: 'Start Date', placeholder: 'e.g. Jan 2020' },
  {
    name: 'endDate',
    label: 'End Date',
    placeholder: 'e.g. Dec 2022 or Present',
  },
  {
    name: 'responsibilities',
    label: 'Responsibilities & Achievements',
    multiline: true,
    placeholder:
      '• Developed a feature that increased user engagement by 20%\n• Led a team of 5 engineers to deliver project ahead of schedule',
  },
]

export default function WorkExperience() {
  return (
    <EntryList
      section="experience"
      title="Work Experience"
      itemName="Experience"
      addLabel="Add Experience"
      fields={FIELDS}
    />
  )
}
