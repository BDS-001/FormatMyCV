import EntryList from './EntryList'

const FIELDS = [
  {
    name: 'school',
    label: 'School / University',
    placeholder: 'e.g. University of California',
  },
  {
    name: 'degree',
    label: 'Degree',
    placeholder: 'e.g. Bachelor of Science in Computer Science',
  },
  { name: 'location', label: 'Location', placeholder: 'e.g. Berkeley, CA' },
  { name: 'startDate', label: 'Start Date', placeholder: 'e.g. Aug 2016' },
  {
    name: 'endDate',
    label: 'End Date',
    placeholder: 'e.g. May 2020 or Present',
  },
  { name: 'gpa', label: 'GPA', placeholder: 'e.g. 3.8/4.0' },
  {
    name: 'courses',
    label: 'Relevant Courses',
    placeholder: 'e.g. Data Structures, Algorithms, Machine Learning',
  },
]

export default function Education() {
  return (
    <EntryList
      section="education"
      title="Education"
      itemName="Education"
      addLabel="Add Education"
      fields={FIELDS}
    />
  )
}
