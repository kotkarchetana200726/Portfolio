export const profile = {
  name: 'Chetana Kotkar',
  firstName: 'Chetana',
  lastName: 'Kotkar',
  role: 'IT Student · AIML Enthusiast · Developer',
  intro:
    'Exploring technology, building intelligent solutions and turning ideas into reality.',
  location: 'Pune, India',
  email: 'chetana.kotkar@example.com',
  github: 'https://github.com/chetanakotkar',
  linkedin: 'https://www.linkedin.com/in/chetanakotkar',
  photo: '/chetana-profile.png.jpeg',
};

export type OrbitCard = {
  id: string;
  title: string;
  detail: string;
};

export const orbitCards: OrbitCard[] = [
  { id: 'skills', title: 'Skills', detail: 'C++ · Python · JS' },
  { id: 'aiml', title: 'AI / ML', detail: 'Intelligent systems' },
  { id: 'development', title: 'Development', detail: 'Web · UI · Logic' },
  { id: 'projects', title: 'Projects', detail: '8 builds & counting' },
  { id: 'education', title: 'Education', detail: 'B.Tech IT · 9.91 CGPA' },
  { id: 'leadership', title: 'Leadership', detail: 'IEI Lead · GFG Mantri' },
  { id: 'achievements', title: 'Achievements', detail: 'GSSOC · Hackathons' },
  { id: 'certifications', title: 'Certifications', detail: 'NPTEL · freeCodeCamp' },
  { id: 'experience', title: 'Experience', detail: 'Thiranex · Intern' },
];

export const education = {
  school: 'JSPM Rajarshi Shahu College of Engineering',
  short: 'JSPM RSCOE',
  degree: 'B.Tech, Information Technology',
  year: 'Second Year',
  detail: 'Focus on Artificial Intelligence & Machine Learning',
};

export const interests = [
  'Artificial Intelligence & Machine Learning',
  'Full-stack web development',
  'Data structures & problem solving',
  'Open-source collaboration',
];

export const skillGroups = [
  {
    label: 'Programming Languages',
    items: ['C++', 'Python', 'C', 'JavaScript'],
    blurb: 'The core languages I think and build in.',
  },
  {
    label: 'Web Fundamentals',
    items: ['HTML', 'CSS', 'Responsive Design'],
    blurb: 'Crafting clean, accessible interfaces.',
  },
  {
    label: 'Computer Science Core',
    items: ['Data Structures & Algorithms', 'OOP'],
    blurb: 'The foundations behind everything I build.',
  },
  {
    label: 'Tools & Practices',
    items: ['Git', 'Version Control', 'Problem Solving'],
    blurb: 'How I work, track and ship.',
  },
];

export const experience = {
  title: 'Web Development Intern',
  company: 'Thiranex',
  points: [
    'Working on live web development projects, translating designs into responsive, user-friendly interfaces.',
    'Collaborating with the team on real-world features, strengthening front-end skills in HTML, CSS and JavaScript.',
  ],
  current: true,
};

export const leadership = [
  {
    role: 'IEI Technical Team Lead',
    org: 'Institution of Engineers (India), Student Chapter',
    detail:
      'Leading the technical team — organizing workshops, coding events and peer learning sessions for the department.',
  },
  {
    role: 'Campus Mantri',
    org: 'GeeksforGeeks Campus Chapter',
    detail:
      'Driving campus-level DSA and competitive programming culture through study groups and problem-solving meets.',
  },
];

export type Project = {
  name: string;
  description: string;
  tags: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: 'MARIX',
    description:
      'A machine-learning-driven project exploring intelligent automation of data workflows and model-backed decision support.',
    tags: ['Python', 'Machine Learning'],
    featured: true,
  },
  {
    name: 'SAATHI',
    description:
      'A companion application built to assist users with everyday tasks, designed around accessibility and simplicity.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    featured: true,
  },
  {
    name: 'MachinaGuard',
    description:
      'A monitoring and safety tool for machine systems — detecting anomalies and surfacing alerts before failures escalate.',
    tags: ['Python', 'AIML'],
    featured: true,
  },
  {
    name: 'Synapse.ai',
    description:
      'An AI-focused project exploring neural networks and intelligent assistants, built as a deep dive into applied machine learning.',
    tags: ['Python', 'AIML'],
    featured: true,
  },
  {
    name: 'E-Commerce Website',
    description:
      'A responsive online store with product listings, cart logic and a clean checkout flow.',
    tags: ['JavaScript', 'HTML', 'CSS'],
  },
  {
    name: 'Task Management Application',
    description:
      'A productivity app for organizing, prioritizing and tracking day-to-day tasks.',
    tags: ['JavaScript', 'DOM'],
  },
  {
    name: 'Smart Expense Tracker',
    description:
      'A personal finance tracker that categorizes spending and visualizes monthly budgets.',
    tags: ['JavaScript', 'Data Handling'],
  },
  {
    name: 'Duplicate File Finder',
    description:
      'A utility that scans directories and identifies duplicate files efficiently using hashing.',
    tags: ['Python', 'Algorithms'],
  },
];

export const achievements = [
  {
    title: '9.91 CGPA',
    detail: 'Consistent top academic performance across semesters in B.Tech IT.',
  },
  {
    title: 'Hackathon Achievements',
    detail:
      'Built working prototypes under tight time constraints at competitive hackathons.',
  },
  {
    title: 'GSSOC Contributor',
    detail:
      'Participated in GirlScript Summer of Code, contributing to open-source projects.',
  },
  {
    title: 'Technical Recognitions',
    detail:
      'Recognized by departments and chapters for technical leadership and event organization.',
  },
];

export const certifications = [
  {
    name: 'NPTEL — Japanese Language',
    issuer: 'NPTEL',
    status: 'Completed' as const,
  },
  {
    name: 'Responsive Web Design / JavaScript',
    issuer: 'freeCodeCamp',
    status: 'In Progress' as const,
  },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];
