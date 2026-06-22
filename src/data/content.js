// Centralized content for the CampusCode pitch site.
// Edit copy here without touching component logic.

import {
  Code2,
  Cpu,
  Layout,
  Server,
  Palette,
  Cloud,
  FolderGit2,
  Contact,
  Map,
  Mic,
  FileText,
  ListChecks,
  Bot,
} from 'lucide-react'

export const HERO_STATS = [
  { value: 500, suffix: '+', label: 'DSA Problems' },
  { value: 12, suffix: '', label: 'Programming Languages' },
  { value: null, display: 'AI', label: 'Powered' },
  { value: null, display: 'Cloud', label: 'IDE' },
]

export const HERO_ROTATING = ['developers', 'engineers', 'builders', 'founders']

export const FOUNDER = {
  name: 'Anjaneyulu Lokapally',
  role: 'Founder & CEO · Full-Stack Developer',
  tagline: 'MERN Stack · AI & ML Enthusiast',
  location: 'Rajkot, Gujarat, India',
  // Drop your photo at public/founder.jpg (falls back to a placeholder if missing).
  photo: '/founder.jpg',
  motto: ['Build', 'Solve', 'Grow'],
  degree: 'B.Tech Computer Science (AI & ML)',
  university: 'Marwadi University',
  semester: '5th Semester',
  cgpa: '9.25',
  achievements: [
    '1st Runner-Up — WebX Hackathon 2026',
    'Top 10 — HackHertz Hackathon',
    'Smart India Hackathon Participant',
    '450+ DSA Problems Solved (C++)',
    'Full-Stack MERN Developer',
    'AWS · Docker · CI/CD Pipelines',
    'Walmart Global Tech (Forage) Certified',
    'Open Source Contributor',
  ],
  mission:
    'To help every student become industry-ready through affordable, AI-powered, hands-on learning and career preparation.',
  links: {
    github: '#',
    linkedin: '#',
    portfolio: 'https://campuscode.dev',
    email: 'mailto:anjaneyulu.dev01@gmail.com',
  },
  timeline: [
    { year: 'Jul 2024', title: 'Started B.Tech CSE (AI & ML)', detail: 'Marwadi University · CGPA 9.25' },
    { year: 'Sep 2025', title: 'Founded CampusCode.dev', detail: 'Built solo on the MERN stack' },
    { year: '2025', title: 'Shipped to Production', detail: 'Dockerized & deployed on AWS with CI/CD' },
    { year: '2026', title: '1st Runner-Up — WebX Hackathon', detail: 'Built Xinity, a hackathon platform' },
  ],
}

export const PROBLEM_FLOW = [
  'LeetCode',
  'GeeksforGeeks',
  'YouTube',
  'Udemy',
  'VS Code',
  'ChatGPT',
  'Resume Tools',
]

export const PROBLEM_FUNNEL = ['Confusion', 'Drop Off', 'Poor Placement Outcomes']

export const PROBLEM_CARDS = [
  {
    title: 'Fragmented Learning',
    desc: 'Students constantly switch between platforms.',
  },
  {
    title: 'Expensive Bootcamps',
    desc: '₹50,000–₹3,00,000 programs are inaccessible.',
  },
  {
    title: 'No End-to-End Journey',
    desc: 'No platform covers learning to placement.',
  },
  {
    title: 'Low Motivation',
    desc: 'Most students quit due to lack of engagement.',
  },
]

export const WHW = [
  {
    tag: 'Why',
    text: 'Every capable student deserves to become job-ready without paying for expensive bootcamps.',
  },
  {
    tag: 'How',
    text: 'Combine everything into one AI-guided, gamified ecosystem.',
  },
  {
    tag: 'What',
    text: 'CampusCode. The complete platform for coding, projects, interview preparation, and placements.',
  },
]

export const ECOSYSTEM_MODULES = [
  { name: 'DSA', icon: Code2 },
  { name: 'Core CS', icon: Cpu },
  { name: 'Frontend Lab', icon: Layout },
  { name: 'Backend Lab', icon: Server },
  { name: 'UI/UX Lab', icon: Palette },
  { name: 'Cloud Lab', icon: Cloud },
  { name: 'Projects', icon: FolderGit2 },
  { name: 'Portfolio', icon: Contact },
  { name: 'Roadmaps', icon: Map },
  { name: 'AI Interviews', icon: Mic },
  { name: 'Resume Forge', icon: FileText },
  { name: 'Applications', icon: ListChecks },
  { name: 'AI Assistant', icon: Bot },
]

export const LABS = [
  {
    title: 'Frontend Development Lab',
    icon: Layout,
    accent: 'from-cyan-400 to-blue-500',
    topics: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'API Integration', 'Responsive Design'],
    outcome: 'Build modern web applications.',
  },
  {
    title: 'Backend Development Lab',
    icon: Server,
    accent: 'from-emerald-400 to-teal-500',
    topics: ['Node.js', 'Express.js', 'REST APIs', 'Authentication', 'MongoDB', 'Security'],
    outcome: 'Build scalable backend systems.',
  },
  {
    title: 'UI/UX Design Lab',
    icon: Palette,
    accent: 'from-pink-400 to-fuchsia-500',
    topics: ['Figma', 'Design Systems', 'Wireframing', 'Prototyping', 'Accessibility'],
    outcome: 'Design products users love.',
  },
  {
    title: 'Cloud & DevOps Lab',
    icon: Cloud,
    accent: 'from-violet-400 to-purple-500',
    topics: ['AWS', 'Docker', 'Linux', 'Nginx', 'CI/CD', 'GitHub Actions'],
    outcome: 'Deploy and manage production applications.',
  },
  {
    title: 'Project Labs',
    icon: FolderGit2,
    accent: 'from-amber-400 to-orange-500',
    topics: ['Guided Projects', 'Team Projects', 'Portfolio Projects', 'Startup Simulations', 'Hackathons'],
    outcome: 'Build a strong public portfolio.',
  },
]

export const LAB_FLOW = ['Learn', 'Practice', 'Build', 'Deploy', 'Showcase', 'Get Hired']

export const JOURNEY = [
  { step: 'Learn', desc: 'Master concepts with guided tracks & AI tutoring.' },
  { step: 'Practice', desc: '500+ problems with a real execution engine.' },
  { step: 'Build', desc: 'Ship real projects in a cloud IDE.' },
  { step: 'Prepare', desc: 'AI voice interviews & resume forging.' },
  { step: 'Apply', desc: 'Track applications & company-specific prep.' },
  { step: 'Get Hired', desc: 'Walk in placement-ready.' },
]

export const FEATURE_GROUPS = [
  {
    letter: 'A',
    title: 'Practice & Problem Solving',
    icon: Code2,
    items: [
      '500+ Curated DSA Problems',
      'Judge0 Execution Engine',
      'Hidden Test Cases',
      'Hints',
      'Editorials',
      'Complexity Analysis',
      'Algorithm Visualizations',
    ],
  },
  {
    letter: 'B',
    title: 'Core CS Subjects',
    icon: Cpu,
    items: ['Operating Systems', 'DBMS', 'Computer Networks', 'OOP'],
    extra: {
      label: 'Gamified Through',
      items: ['Flashcard Battles', 'Quiz Dungeons', 'Boss Fights', 'Speed Rounds'],
    },
  },
  {
    letter: 'C',
    title: 'Career Roadmaps',
    icon: Map,
    items: ['Skill Trees', 'XP', 'Levels', 'Weekly Plans', 'AI Generated Roadmaps'],
  },
  {
    letter: 'D',
    title: 'Placement Preparation',
    icon: Mic,
    items: [
      'AI Voice Interviews',
      'Resume Forge',
      'Applications Tracker',
      'Readiness Dashboard',
      'Company-Specific Preparation',
    ],
  },
  {
    letter: 'E',
    title: 'Projects & Portfolio',
    icon: FolderGit2,
    items: ['Guided Project Quests', 'Portfolio Gallery', 'Hackathon Hub', 'Builder Rank'],
  },
  {
    letter: 'F',
    title: 'In-Browser Code Editor',
    icon: Cloud,
    items: [
      'VS Code-Style Code Editor',
      'Multi-Language Support',
      'Syntax Highlighting & Autocomplete',
      'AI Coding Assistant',
    ],
  },
  {
    letter: 'G',
    title: 'AI Everywhere',
    icon: Bot,
    items: ['Gemini', 'Groq / LLaMA', 'AI Tutor', 'AI Interviewer', 'AI Feedback'],
  },
  {
    letter: 'H',
    title: 'Motivation & Social',
    icon: Contact,
    items: ['XP', 'Badges', 'Streaks', 'Leaderboards', 'Friends'],
  },
  {
    letter: 'I',
    title: 'Development Labs',
    icon: Palette,
    items: [
      'Frontend Development Lab',
      'Backend Development Lab',
      'UI/UX Design Lab',
      'Cloud & DevOps Lab',
      'Guided Learning Paths',
      'Practical Assignments',
      'Portfolio-Based Learning',
    ],
  },
]

export const TECH_STACK = [
  { name: 'React + Vite', detail: 'Frontend' },
  { name: 'Node.js + Express', detail: 'API Layer' },
  { name: 'MongoDB', detail: 'Database' },
  { name: 'Judge0', detail: 'Code Execution' },
  { name: 'Docker', detail: 'Sandboxing' },
  { name: 'Gemini + Groq', detail: 'AI Engines' },
  { name: 'AWS EC2 + Nginx', detail: 'Infrastructure' },
  { name: 'Production', detail: 'Live & Running' },
]

export const COMPARISON = {
  columns: ['CampusCode', 'LeetCode', 'GeeksforGeeks', 'HackerRank', 'Coursera/Udemy', 'Scaler'],
  rows: [
    { feature: 'DSA Practice', values: [true, true, true, true, false, true] },
    { feature: 'Core CS Subjects', values: [true, false, true, false, true, true] },
    { feature: 'Frontend Development Lab', values: [true, false, false, false, true, false] },
    { feature: 'Backend Development Lab', values: [true, false, false, false, true, false] },
    { feature: 'UI/UX Design Lab', values: [true, false, false, false, true, false] },
    { feature: 'Cloud & DevOps Lab', values: [true, false, false, false, true, false] },
    { feature: 'Guided Skill Labs', values: [true, false, false, false, false, true] },
    { feature: 'AI Voice Interviews', values: [true, false, false, false, false, false] },
    { feature: 'Guided Projects', values: [true, false, false, false, true, true] },
    { feature: 'Portfolio Builder', values: [true, false, false, false, false, false] },
    { feature: 'Career Roadmaps', values: [true, false, true, false, false, true] },
    { feature: 'In-Browser Code Editor', values: [true, true, false, true, false, false] },
    { feature: 'AI Assistant', values: [true, false, false, false, false, false] },
    { feature: 'Gamification', values: [true, false, false, true, false, false] },
    { feature: 'Applications Tracker', values: [true, false, false, false, false, false] },
    { feature: 'All In One Platform', values: [true, false, false, false, false, false] },
  ],
}

export const PRICING = [
  {
    name: 'FREE',
    price: '₹0',
    period: '',
    features: ['Explore', 'Limited Problems', 'Basic AI'],
    highlight: false,
  },
  {
    name: 'PRO',
    price: '₹119',
    period: '/month',
    features: ['All Practice', 'Projects', 'Standard AI'],
    highlight: true,
  },
  {
    name: 'PREMIUM',
    price: '₹199',
    period: '/month',
    features: ['Everything', 'Advanced AI Interviews', 'Priority Features'],
    highlight: false,
  },
]

export const REVENUE = [
  { type: 'B2C', who: 'Students', desc: 'Direct subscriptions across Free, Pro and Premium tiers.' },
  {
    type: 'B2B / B2I',
    who: 'Colleges · Universities · Placement Cells',
    desc: 'Institutional licenses, dashboards and placement readiness at scale.',
  },
]

export const ROADMAP = [
  'AI & Machine Learning Lab',
  'Mobile Development Lab',
  'Cybersecurity Lab',
  'Data Science Lab',
  'Blockchain Lab',
  'System Design Lab',
  'Mobile App',
  'College Dashboards',
  'AI Mentor',
  'Recruiter Network',
]

export const MARKET = [
  { label: 'TAM', value: '[TAM]', desc: 'Total Addressable Market' },
  { label: 'SAM', value: '[SAM]', desc: 'Serviceable Available Market' },
  { label: 'SOM', value: '[SOM]', desc: 'Serviceable Obtainable Market' },
]

export const CONTACT = [
  { label: 'Email', value: 'anjaneyulu.dev01@gmail.com', href: 'mailto:anjaneyulu.dev01@gmail.com' },
  { label: 'Phone', value: '+91 9603947155', href: 'tel:+919603947155' },
  { label: 'LinkedIn', value: 'Anjaneyulu Lokapally', href: '#' },
  { label: 'GitHub', value: '@anjaneyulu-dev', href: '#' },
  { label: 'Portfolio', value: 'CampusCode.dev', href: 'https://campuscode.dev' },
]

export const NAV_LINKS = [
  { label: 'Founder', href: '#founder' },
  { label: 'Problem', href: '#problem' },
  { label: 'Platform', href: '#platform' },
  { label: 'Labs', href: '#labs' },
  { label: 'Features', href: '#features' },
  { label: 'Compare', href: '#comparison' },
  { label: 'Pricing', href: '#business' },
  { label: 'Vision', href: '#vision' },
]
