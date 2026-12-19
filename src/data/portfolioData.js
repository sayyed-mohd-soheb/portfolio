export const navLinks = [
  { label: 'Home', href: '/', active: true },
  { label: 'About Me', href: '/about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/projects' },
  { label: 'Education', href: '/#education' },
  { label: 'Certifications', href: '/certifications' },
];

export const tickerItems = [
  { statusClass: 'c', text: 'Completed · B.E. E&TC, QA internship' },
  { statusClass: 'i', text: "In progress · Master's in Data Science" },
  { statusClass: 'p', text: 'Planned · [Your goal]' },
];

export const chapters = [
  {
    number: '01',
    title: 'Signal',
    subtitle: 'B.E. Electronics & Telecommunication',
    statusClass: 'c',
    statusLabel: 'Completed',
    dates: '[dates]',
    planned: false,
  },
  {
    number: '02',
    title: 'Rigor',
    subtitle: 'QA Internship · [Company]',
    statusClass: 'c',
    statusLabel: 'Completed',
    dates: '[dates]',
    planned: false,
  },
  {
    number: '03',
    title: 'Insight',
    subtitle: "Master's in Data Science · Symbiosis",
    statusClass: 'i',
    statusLabel: 'In progress',
    dates: '[dates]',
    planned: false,
  },
  {
    number: '04',
    title: 'Next',
    subtitle: '[Career goal]',
    statusClass: 'p',
    statusLabel: 'Planned',
    dates: '[dates]',
    planned: true,
  },
];

export const featuredProject = {
  category: 'Data Science',
  statusClass: 'i',
  statusLabel: 'In progress',
  title: '[Project title]',
  description: '[One line on what it is and does.]',
  tools: ['[Tool]', '[Tool]'],
  year: '[Year]',
};

export const secondaryProjects = [
  {
    category: 'Engineering',
    statusClass: 'c',
    statusLabel: 'Completed',
    title: '[Project title]',
    description: '[One line on what it is and does.]',
    tools: ['[Tool]', '[Tool]'],
    year: '[Year]',
  },
  {
    category: 'QA',
    statusClass: 'c',
    statusLabel: 'Completed',
    title: '[Project title]',
    description: '[One line on what it is and does.]',
    tools: ['[Tool]', '[Tool]'],
    year: '[Year]',
  },
];

export const skillColumns = [
  {
    heading: 'Programming',
    items: [
      { name: '[Skill]', level: '[level]', learning: false },
      { name: '[Skill]', level: '[level]', learning: false },
      { name: '[Skill]', level: 'Learning', learning: true },
    ],
  },
  {
    heading: 'Data & ML',
    items: [
      { name: '[Skill]', level: '[level]', learning: false },
      { name: '[Skill]', level: '[level]', learning: false },
      { name: '[Skill]', level: 'Learning', learning: true },
    ],
  },
  {
    heading: 'Testing & QA',
    items: [
      { name: '[Skill]', level: '[level]', learning: false },
      { name: '[Skill]', level: '[level]', learning: false },
      { name: '[Skill]', level: 'Learning', learning: true },
    ],
  },
  {
    heading: 'Electronics',
    items: [
      { name: '[Skill]', level: '[level]', learning: false },
      { name: '[Skill]', level: '[level]', learning: false },
      { name: '[Skill]', level: 'Learning', learning: true },
    ],
  },
];
