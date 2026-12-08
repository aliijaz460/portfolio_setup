// =============================================================
//  DEFAULT PORTFOLIO CONTENT.
//  The site shows this until you save content from the admin
//  panel (/admin). After that, content comes from the server
//  (Supabase or server/data/content.json) and this file is only
//  the fallback. Anything wrapped in [brackets] is a placeholder.
// =============================================================

export const profile = {
  name: 'Muhammad Ali', // or 'Muhammad Ali Ijaz' — confirm
  role: 'Full-Stack Developer',
  headline: 'React, Next.js, Node.js & MongoDB',
  intro:
    'I build responsive web experiences and practical full-stack applications, from intuitive interfaces to APIs and database-backed features.',
  location: 'Lahore, Pakistan',
  timezone: 'UTC+5',
  badge: 'Full-Stack Developer · Lahore, Pakistan', // small pill above the name
  badges: ['React & Next.js', 'Node.js & MongoDB'], // floating labels around the photo
  // Replace with your own photo, e.g. '/profile.png' (put the file in client/public/)
  photo: '/profile-placeholder.svg',
  // Optional: link to your CV PDF in client/public/, e.g. '/Muhammad-Ali-CV.pdf'
  cvUrl: '',
};

export const contact = {
  email: 'aliejaz4600@gmail.com',
  phone: '[Add phone]',
  github: '', // e.g. 'https://github.com/your-username'
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-profile'
};

// Order must match the order of sections on the page
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

// Scrolling strip under the hero
export const techTiles = [
  'React',
  'Next.js',
  'Node.js',
  'Express',
  'MongoDB',
  'TypeScript',
  'Tailwind CSS',
  'Flutter',
];

export const services = [
  {
    title: 'Front-end Development',
    icon: 'monitor',
    text: 'Responsive React and Next.js interfaces, reusable components, and Figma-to-React implementation with clean, accessible markup.',
  },
  {
    title: 'Back-end & APIs',
    icon: 'server',
    text: 'REST APIs with Node.js and Express, JWT authentication, backend workflows, and database integration with MongoDB and SQL.',
  },
  {
    title: 'Full-Stack Features',
    icon: 'layers',
    text: 'End-to-end features that connect the interface, API, and database — forms, validation, state management, and dashboards.',
  },
];

export const skillGroups = [
  {
    title: 'Frontend',
    items: ['JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Redux Toolkit', 'HTML & CSS', 'Tailwind CSS', 'Bootstrap', 'Responsive UI', 'Figma-to-React'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT authentication', 'Backend workflows', 'API integration'],
  },
  {
    title: 'Databases',
    items: ['MongoDB', 'Mongoose', 'SQL', 'Firebase / Firestore'],
  },
  {
    title: 'Tools & Workflow',
    items: ['Git & GitHub', 'Vercel', 'Postman', 'Figma', 'Agile / Scrum', 'Claude Code', 'Android Studio / Flutter', 'C++'],
  },
];

export const projects = [
  {
    title: 'Lumiscape Smart Lighting Platform',
    type: 'Web frontend · Smart-device dashboard',
    summary:
      'Frontend work on a smart lighting platform: dashboards, energy insights, devices, rooms, groups, smart control, reports, users & roles, and settings.',
    highlights: [
      'Enterprise and user dashboards with energy and cost display',
      'Room management, custom device categories, and room insights',
      'Forms with React Hook Form, charts with Recharts, routing with React Router',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'Recharts'],
    role: 'Frontend development',
    demo: 'https://lumiscape-frontend-v2.vercel.app/',
    repo: '',
    image: '', // e.g. '/projects/lumiscape.png'
  },
  {
    title: 'Drive Smart',
    type: 'Flutter Android app · Final-year project',
    summary:
      'Connects learner drivers with certified driving trainers. Built as a team project at Riphah International University.',
    highlights: [
      'Trainer–trainee matching, including gender-specific matching',
      'Scheduling and booking with table_calendar, progress tracking, quizzes',
      'Firebase Auth, Cloud Firestore, Google Maps and geolocation',
    ],
    stack: ['Flutter', 'Firebase Auth', 'Firestore', 'Google Maps'],
    role: 'Team project — [confirm my contribution]',
    demo: '',
    repo: '',
    image: '',
  },
  {
    title: 'All On Wheels',
    type: 'Web app · Car search & comparison',
    summary: 'Helps users browse, search, and compare cars side by side.',
    highlights: ['Car search and browsing', 'Side-by-side comparison', '[Add more confirmed features]'],
    stack: ['[Confirm stack]'],
    role: '[Confirm role]',
    demo: '',
    repo: '',
    image: '',
  },
  {
    title: 'Contact Form Outreach Automation',
    type: 'Python tooling · Browser automation',
    summary:
      'Internal productivity tool that reads lead lists from Excel, works through website contact forms in the browser, tracks status, and captures screenshot evidence.',
    highlights: ['Excel input and status tracking', 'Playwright browser handling', 'Screenshot proof and logs'],
    stack: ['Python', 'Playwright', 'Excel'],
    role: 'Built the automation',
    demo: '',
    repo: '',
    image: '',
  },
];

export const experience = [
  {
    role: 'Business Development',
    company: 'HM',
    dates: '[Start date] – Present',
    current: true,
    points: [
      'Connect with US contractors and help them access design/drafting and estimating services.',
      'Exposure to client needs, communication, and real business workflows.',
    ],
    note: 'Current role — not a software development position.',
  },
  {
    role: 'MERN Stack Intern',
    company: 'Zentix Stack', // confirm spelling: Zentix / Zintex
    dates: '[Confirm dates]',
    points: [
      'React-based interfaces, APIs, and database-backed functionality.',
      'Practical full-stack development tasks on the MERN stack.',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
  },
  {
    role: 'Full Stack Developer',
    company: 'Pak Elektron Limited (PEL)',
    dates: 'Aug 2025 – Sep 2025',
    points: [
      'Worked on React interfaces and frontend functionality.',
      'Contributed to backend/API workflows and secure application features.',
      'Worked on performance and application improvements.',
    ],
    tech: ['React.js', 'REST APIs', 'Backend workflows'],
  },
];

export const education = {
  degree: 'BS Computer Science',
  school: 'Riphah International University, Lahore',
  dates: '2021 – 2025',
};

export const about = {
  heading: 'I turn ideas and designs into working, polished web applications.',
  text:
    'I’m a Computer Science graduate (Riphah International University, 2021 – 2025) with hands-on experience in the MERN stack and modern frontend development. I’ve worked on responsive React interfaces, reusable UI components, REST APIs, authentication, and database integration — and I learn best by building real projects.',
  quoteTitle: 'Learning by Building',
  quote:
    'I enjoy turning ideas and designs into functional, polished web applications, and learning practical technologies by building projects.',
};

// Three small cards under the hero buttons
export const stats = [
  { value: '4+', label: 'Projects Built' },
  { value: '3', label: 'Companies Worked' },
  { value: '20+', label: 'Skills Mastered' },
];

export const focusAreas = [
  { title: 'Modern Frontend', text: 'React, Next.js, Redux Toolkit, Tailwind CSS and reusable components.' },
  { title: 'APIs & Backend', text: 'Node.js, Express, REST APIs and JWT authentication.' },
  { title: 'Databases', text: 'MongoDB with Mongoose, SQL and Firebase / Firestore.' },
  { title: 'Design to Code', text: 'Figma-to-React implementation with responsive layouts.' },
];

export const typewriterRoles = [
  'Full-Stack Developer',
  'React Specialist',
  'MERN Stack Engineer',
  'Problem Solver',
];

export const whyMe = [
  {
    icon: 'zap',
    title: 'Fast Learner',
    text: 'I pick up new technologies quickly and ship real features, not just follow tutorials.',
  },
  {
    icon: 'code',
    title: 'Clean Code',
    text: 'Readable, maintainable code with proper structure and industry best practices.',
  },
  {
    icon: 'users',
    title: 'Team Player',
    text: 'Clear communication, openness to feedback, and effective collaboration in agile teams.',
  },
  {
    icon: 'target',
    title: 'Result-Oriented',
    text: 'I focus on delivering working solutions that solve real problems, on time.',
  },
];

export const defaultContent = {
  profile,
  about,
  contact,
  techTiles,
  services,
  skillGroups,
  projects,
  experience,
  education,
  stats,
  focusAreas,
  typewriterRoles,
  whyMe,
};

// Fills in anything missing from saved content with the defaults above.
export function withDefaults(data) {
  if (!data || typeof data !== 'object') return defaultContent;
  const merged = { ...defaultContent, ...data };
  for (const key of ['profile', 'about', 'contact', 'education']) {
    const saved = Object.fromEntries(
      // A leftover "[placeholder]" in saved content should not hide a real default
      Object.entries(data[key] || {}).filter(([, v]) => !(typeof v === 'string' && v.startsWith('[')))
    );
    merged[key] = { ...defaultContent[key], ...saved };
  }
  for (const key of ['techTiles', 'services', 'skillGroups', 'projects', 'experience', 'stats', 'focusAreas', 'typewriterRoles', 'whyMe']) {
    if (!Array.isArray(merged[key])) merged[key] = defaultContent[key];
  }
  return merged;
}
