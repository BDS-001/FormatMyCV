import EntryList from './EntryList'
import { linkProps } from './linkProps'

const FIELDS = [
  {
    name: 'title',
    label: 'Project Title',
    placeholder: 'e.g. E-commerce Website',
  },
  {
    name: 'description',
    label: 'Description',
    multiline: true,
    placeholder:
      '• Built a full-stack e-commerce platform using React, Node.js, and MongoDB\n• Implemented payment processing with Stripe',
  },
  {
    name: 'link',
    label: 'Link',
    placeholder: 'e.g. github.com/username/project',
    ...linkProps,
  },
]

export default function Projects() {
  return (
    <EntryList
      section="projects"
      title="Projects"
      itemName="Project"
      addLabel="Add Project"
      fields={FIELDS}
    />
  )
}
