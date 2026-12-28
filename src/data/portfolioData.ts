export type SkillCategory = 'all' | 'programming' | 'web' | 'database';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  application: string;
  symbol: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  role: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  highlights: string[];
  artworkType: 'staysphere' | 'portfolio';
  year: string;
}

export const PROFILE = {
  brand: 'Nisha.',
  fullName: 'Nisha Patil',
  greeting: "Hello, I'm",
  headline: 'Computer Science Engineering Student',
  tagline:
    'Aspiring Data Analyst passionate about technology, learning and solving problems.',
  institution: 'Basaveshwar Engineering College, Bagalkot',
  aboutParagraph:
    'I am a Computer Science Engineering student at Basaveshwar Engineering College, Bagalkot. I am interested in data analytics and technology. I enjoy learning new skills and working on projects that improve my technical knowledge.',
  email: 'nishaspatil42@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/nisha-patil-80986b333',
  linkedinHandle: 'linkedin.com/in/nisha-patil-80986b333',
  copyright: '© 2026 Nisha Patil. All rights reserved.',
};

export const ACADEMIC_HIGHLIGHTS = [
  { label: 'Institution', value: 'Basaveshwar Engineering College, Bagalkot' },
  { label: 'Discipline', value: 'Computer Science Engineering' },
  { label: 'Career Focus', value: 'Data Analytics & Technology' },
  { label: 'Core Skills', value: '6 Technologies' },
];

export const ABOUT_DETAILS = [
  {
    label: 'Education',
    value: 'Computer Science Engineering, Basaveshwar Engineering College, Bagalkot',
  },
  {
    label: 'Primary Interest',
    value: 'Data Analytics & Problem Solving',
  },
  {
    label: 'Frontend Practice',
    value: 'Building clean, responsive interfaces with HTML, CSS, and JavaScript',
  },
  {
    label: 'Approach',
    value: 'Continuous learning through hands-on academic and personal projects',
  },
];

export const SKILL_FILTERS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'programming', label: 'Programming' },
  { id: 'web', label: 'Web Development' },
  { id: 'database', label: 'Database' },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'programming',
    categoryLabel: 'Programming',
    symbol: 'Py',
    summary: 'Core language for scripting, logic building, and data analysis fundamentals.',
    application: 'Data exploration, problem solving, and foundational analytical workflows.',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'programming',
    categoryLabel: 'Programming',
    symbol: 'Ja',
    summary: 'Object-oriented programming fundamentals and structured software design.',
    application: 'Data structures, algorithms, and computer science coursework.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'web',
    categoryLabel: 'Web Development',
    symbol: 'Ht',
    summary: 'Semantic document markup for accessible and clearly structured web pages.',
    application: 'Page architecture across StaySphere and this personal portfolio.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'web',
    categoryLabel: 'Web Development',
    symbol: 'Cs',
    summary: 'Responsive layouts, clean typography, spacing systems, and visual polish.',
    application: 'Mobile-friendly grids, cohesive color systems, and smooth transitions.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'web',
    categoryLabel: 'Web Development',
    symbol: 'Js',
    summary: 'Interactive behavior and dynamic client-side experiences on the web.',
    application: 'DOM interactivity, filtering, navigation states, and responsive controls.',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'database',
    categoryLabel: 'Database',
    symbol: 'Sq',
    summary: 'Structured querying for organizing, filtering, and analyzing relational data.',
    application: 'Database coursework, joins, aggregations, and data retrieval.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'staysphere',
    index: '01',
    title: 'StaySphere',
    role: 'Frontend Development',
    year: '2026',
    shortDescription:
      'A travel accommodation platform project connecting travellers and property managers. My contribution focuses on frontend development.',
    fullDescription:
      'StaySphere is a travel accommodation platform designed to bring travellers and property managers together in a straightforward experience. My contribution focuses on frontend development—crafting clear page layouts, intuitive navigation, and responsive screens that make browsing stays easy across devices.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Designed clean, responsive frontend layouts for discovering travel accommodations',
      'Structured clear navigation paths connecting travellers and property managers',
      'Focused on readable typography, balanced spacing, and consistent visual hierarchy',
    ],
    artworkType: 'staysphere',
  },
  {
    id: 'portfolio',
    index: '02',
    title: 'Personal Portfolio Website',
    role: 'Design & Frontend Development',
    year: '2026',
    shortDescription:
      'A responsive website showcasing my introduction, skills and projects.',
    fullDescription:
      'A dedicated personal portfolio website built to introduce my academic background in Computer Science Engineering, highlight my growing skill set in programming, web development, and SQL, and present my featured projects in a clean, accessible layout.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Responsive structure tailored for both desktop and mobile screens',
      'Interactive skill filtering and project detail views for clear browsing',
      'Direct contact options with one-click email copy and message composition',
    ],
    artworkType: 'portfolio',
  },
];
