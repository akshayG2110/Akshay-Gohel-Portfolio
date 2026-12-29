/**
 * Centralized Portfolio Content
 *
 * Update personal details, skills, experience, projects, and education here
 * without modifying any layout or component code.
 *
 * Search for "TODO" to find placeholders that still need real links/assets.
 */

export type ProjectCategory = 'All' | 'Full-Stack' | 'ML/Data' | 'Frontend';

export interface SkillItem {
  name: string;
  /** Optional status marker (e.g. "in progress") */
  status?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  subtitle?: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  context: string;
  period?: string;
  description: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured?: boolean;
  isCompanyProject?: boolean;
  /** Tech-stack or domain tags explicitly confirmed in resume/notes */
  tags: string[];
  /** Optional note shown if tech stack tags are still pending confirmation */
  tagsTodoNote?: string;
  /** Optional public URLs — action buttons only render when non-empty */
  liveUrl?: string;
  githubUrl?: string;
  /** Optional screenshot path — TODO: add screenshots in public/projects/ */
  screenshot?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization?: string;
  institution: string;
  period: string;
  detail?: string;
}

export interface WorkflowStep {
  id: string;
  tool: string;
  role: string;
  description: string;
  status?: string;
}

export const PROFILE = {
  name: 'Akshay Gohel',
  monogram: 'AG',
  headline: 'Full Stack Web Developer',
  location: 'Bhavnagar, Gujarat, India',
  email: 'akshaygohel909@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/akshaygohel-234744285',
  // TODO: add your GitHub profile URL (e.g. 'https://github.com/your-username')
  // GitHub icons stay hidden while this string is empty.
  githubUrl: '',
  siteUrl: 'https://akshay-gohel-portfolio.vercel.app/',
  // TODO: Replace public/Akshay_Gohel_Resume.pdf with Akshay_Gohel_-_Full_Stack_Web_Developer_Resume.pdf
  resumeUrl: '/Akshay_Gohel_Resume.pdf',
  resumeDownloadName: 'Akshay_Gohel_Resume.pdf',
  availabilityBadge: 'Open to internships and full-time roles',
  heroValueStatement:
    'Building and shipping live full-stack web applications with React.js, Node.js, and MongoDB — backed by automated testing and Coolify deployments.',
  typingRoles: [
    'React.js • Node.js • MongoDB',
    'REST APIs • Postman • Testing',
    'Playwright • Python • JS Scripts',
    'Coolify Deployments • Client Delivery',
  ],
  aboutSummary:
    'Full Stack Developer with industry experience on a live real estate CRM at The Insomniacs, working with React.js, Node.js and MongoDB. Work covers feature development, REST API integration, automated testing and deployment on Coolify. Experienced in turning client requirements into development tasks and working with the team. BCA student (Honors in Mobile Application Development), graduating 2027.',
  aboutHighlights: [
    {
      id: 'industry',
      label: 'Current Role',
      value: 'The Insomniacs',
      detail: 'Web Developer (Sem 7 Internship)',
    },
    {
      id: 'education',
      label: 'Degree',
      value: 'BCA (Honors)',
      detail: 'Mobile App Development · 2027',
    },
    {
      id: 'focus',
      label: 'Core Stack',
      value: 'React · Node · MongoDB',
      detail: 'REST APIs & Responsive UI',
    },
    {
      id: 'delivery',
      label: 'Quality & Ops',
      value: 'Testing & Coolify',
      detail: 'Playwright, Postman & Deployments',
    },
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    skills: [
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'Python' },
      { name: 'HTML' },
      { name: 'CSS' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { name: 'React' },
      { name: 'Tailwind CSS' },
      { name: 'Bootstrap' },
      { name: 'Responsive Web Design' },
    ],
  },
  {
    id: 'backend-db',
    title: 'Backend & Database',
    skills: [
      { name: 'Node.js' },
      { name: 'REST APIs' },
      { name: 'MongoDB' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    skills: [
      { name: 'Playwright', status: 'in progress' },
      { name: 'Python and JavaScript test scripts' },
      { name: 'Postman' },
      { name: 'Functional Testing' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: [
      { name: 'Coolify' },
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'JSON' },
      { name: 'Markdown' },
      { name: 'AI-assisted development and testing' },
    ],
  },
  {
    id: 'professional',
    title: 'Professional',
    skills: [
      { name: 'Client Communication' },
      { name: 'Requirement Gathering' },
      { name: 'Team Coordination' },
    ],
  },
];

export const WORKFLOW_HIGHLIGHTS: WorkflowStep[] = [
  {
    id: 'api-qa',
    tool: 'Postman',
    role: 'API & Functional Testing',
    description:
      'API testing, functional testing, and regression testing before production releases.',
  },
  {
    id: 'automation',
    tool: 'Playwright & Scripts',
    role: 'Automated Testing',
    description:
      'Python and JavaScript test scripts plus Playwright automation tests for key user workflows.',
    status: 'in progress',
  },
  {
    id: 'deployment',
    tool: 'Coolify',
    role: 'Release & Domain Management',
    description:
      'Deploying and maintaining applications with dedicated domains and separate client URLs on shared servers.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'insomniacs-2026',
    role: 'Web Developer',
    company: 'The Insomniacs',
    subtitle: 'Semester 7 Industry Internship',
    period: 'July 2026 – Present',
    current: true,
    bullets: [
      'Develop and maintain frontend and backend features using React.js, Node.js and MongoDB for ACX Totality, a real estate CRM.',
      'Integrate REST APIs, fix bugs, troubleshoot technical issues, and improve application performance.',
      'Write Python and JavaScript test scripts and develop Playwright automation tests for key user workflows.',
      'Perform API testing using Postman, functional testing, and regression testing before production releases.',
      'Deploy and maintain applications using Coolify, managing dedicated domains and separate client URLs on shared servers.',
      'Gather client requirements, convert them into technical tasks, coordinate team activities, and track development progress.',
    ],
  },
  {
    id: 'midnight-2025',
    role: 'Front-End Web Developer Intern',
    company: 'Midnight Digital Pvt. Ltd',
    period: 'May – June 2025',
    bullets: [
      'Built responsive pages with React, Bootstrap and Tailwind CSS.',
      'Used Git and GitHub for version control and tested APIs in Postman.',
      'Began learning Python.',
    ],
  },
  {
    id: 'midnight-2024',
    role: 'Front-End Web Developer Intern',
    company: 'Midnight Digital Pvt. Ltd',
    period: 'June 2024',
    bullets: [
      'Designed and built responsive websites for mobile and desktop, including layouts and user interface.',
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'ML/Data',
  'Frontend',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'acx-totality',
    title: 'ACX Totality — Real Estate CRM (Standalone and Lite)',
    context: 'The Insomniacs',
    period: 'July 2026 – Present',
    description:
      'Develop features, fix bugs, perform automated testing and manage deployments for a live real estate CRM used across standalone and lite setups.',
    category: 'Full-Stack',
    featured: true,
    isCompanyProject: true,
    tags: ['React.js', 'Node.js', 'MongoDB', 'Playwright', 'Coolify'],
    // Company project — no public link unless explicitly authorized/provided
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'moventra',
    title: 'Moventra — Real Estate CRM for Brokers',
    context: 'Personal Project',
    description:
      'Independently built a CRM with property management, lead tracking, client management and follow-up features.',
    category: 'Full-Stack',
    featured: true,
    // TODO: confirm and add exact tech stack tags for Moventra
    tags: ['Real Estate CRM', 'Property Management', 'Lead Tracking'],
    // TODO: add Moventra liveUrl and/or githubUrl when available
    liveUrl: '',
    githubUrl: '',
    // TODO: add screenshot path e.g. '/projects/moventra.png'
    screenshot: '',
  },
  {
    id: 'asset-management',
    title: 'Organization Asset Management System',
    context: 'Personal Project',
    description:
      'Prototype for asset registration, allocation tracking and organizational asset management.',
    category: 'Full-Stack',
    // TODO: confirm and add exact tech stack tags for Organization Asset Management System
    tags: ['Asset Registration', 'Allocation Tracking', 'Prototype'],
    // TODO: add liveUrl and/or githubUrl when available
    liveUrl: '',
    githubUrl: '',
    screenshot: '',
  },
  {
    id: 'adapt',
    title: 'ADAPT — Autonomous Data Analysis and Prediction Toolkit',
    context: 'Personal Project',
    description:
      'Toolkit for data processing, visualization, automated analysis and predictive modeling.',
    category: 'ML/Data',
    // TODO: confirm and add exact tech stack tags for ADAPT
    tags: ['Data Processing', 'Visualization', 'Predictive Modeling'],
    // TODO: add liveUrl and/or githubUrl when available
    liveUrl: '',
    githubUrl: '',
    screenshot: '',
  },
  {
    id: 'instagram-spam-detection',
    title: 'Instagram Spam Account Detection',
    context: 'Personal Project (Sem-2)',
    description:
      'Machine learning system that identifies spam accounts through data analysis and classification.',
    category: 'ML/Data',
    // TODO: confirm and add exact tech stack tags (e.g. Python libraries)
    tags: ['Machine Learning', 'Data Analysis', 'Classification'],
    // TODO: add liveUrl and/or githubUrl when available
    liveUrl: '',
    githubUrl: '',
    screenshot: '',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bca-gmiu',
    degree: 'Bachelor of Computer Applications (BCA)',
    specialization: 'Honors in Mobile Application Development',
    institution: 'Gyanmanjari Innovative University (GMIU), Bhavnagar',
    period: '2023 – 2027 (expected)',
    detail: 'CGPA 7.31/10 (through Semester 6)',
  },
  {
    id: 'hsc-shree-pm',
    degree: 'Higher Secondary (Commerce)',
    institution: 'Shree P M Secondary and Higher Secondary School, Bhavnagar',
    period: '2021 – 2022',
  },
];
