const resumeSchema = {
  personalInfo: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    website: '',
    summary: '',
  },
  education: [
    {
      school: '',
      degree: '',
      location: '',
      startDate: '',
      endDate: '',
      gpa: '',
      courses: '',
    },
  ],
  experience: [
    {
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      link: '',
      responsibilities: '',
    },
  ],
  skills: [''],
  projects: [
    {
      title: '',
      description: '',
      link: '',
    },
  ],
}

const resumeDefault = {
  personalInfo: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    website: '',
    summary: '',
  },
  education: [],
  experience: [],
  skills: [],
  projects: [],
}

const example = {
  personalInfo: {
    fullName: 'John Smith',
    jobTitle: 'Senior Software Engineer',
    email: 'john.smith@example.com',
    phone: '(555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/johnsmith',
    github: 'github.com/johnsmith',
    website: 'johnsmith.dev',
    summary:
      'Full-stack engineer building fast, reliable web products with React, Node.js and AWS. Leads small teams from design through launch, with a focus on performance and testing.',
  },
  education: [
    {
      school: 'University of California, Berkeley',
      degree: 'Master of Science in Computer Science',
      location: 'Berkeley, CA',
      startDate: 'Aug 2014',
      endDate: 'May 2016',
      gpa: '3.8/4.0',
      courses: 'Algorithms, Machine Learning, Distributed Systems',
    },
    {
      school: 'Stanford University',
      degree: 'Bachelor of Science in Computer Science',
      location: 'Stanford, CA',
      startDate: 'Aug 2010',
      endDate: 'May 2014',
      gpa: '3.7/4.0',
      courses: 'Data Structures, Software Engineering, Database Systems',
    },
  ],
  experience: [
    {
      company: 'Tech Innovations Inc.',
      position: 'Senior Software Engineer',
      location: 'San Francisco, CA',
      startDate: 'Jun 2019',
      endDate: 'Present',
      responsibilities:
        '• Led 5 engineers in moving a monolith to microservices, halving outages\n• Cut p95 API latency by 40% through query tuning and Redis caching\n• Built a CI/CD pipeline that reduced deploy time from 45 to 15 minutes',
    },
    {
      company: 'DataCorp',
      position: 'Software Engineer',
      location: 'Oakland, CA',
      startDate: 'Jul 2016',
      endDate: 'May 2019',
      responsibilities:
        '• Built REST and GraphQL APIs serving over 1 million requests per day\n• Shipped a self-serve reporting dashboard used by 2,000+ customers\n• Mentored 3 junior engineers and introduced code review standards',
    },
  ],
  skills: [
    'Languages: JavaScript, TypeScript, Python, SQL',
    'Frontend: React, Next.js, HTML, CSS',
    'Backend: Node.js, Express, REST, GraphQL',
    'Cloud & DevOps: AWS, Docker, Kubernetes',
    'Databases: PostgreSQL, MongoDB, Redis',
  ],
  projects: [
    {
      title: 'E-commerce Platform',
      description:
        '• Built a full-stack store with React, Node.js and MongoDB\n• Integrated Stripe payments with webhooks for orders and refunds\n• Deployed on AWS with auto-scaling; load-tested to 500 concurrent users',
      link: 'github.com/johnsmith/ecommerce',
    },
    {
      title: 'Machine Learning Image Classifier',
      description:
        '• Trained a TensorFlow image classifier to 95% accuracy on 50,000 images\n• Served the model through a Python API with a React front end\n• Cut inference time by 30% using model quantization',
      link: 'github.com/johnsmith/image-classifier',
    },
  ],
}

export { resumeDefault, example, resumeSchema }
