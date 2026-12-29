export type ProjectType =
  | 'personal'
  | 'company'
  | 'client'
  | 'freelance'
  | 'open-source'
  | 'academic'
  | 'confidential';

export interface ProjectOtherLink {
  label: string;
  url: string;
}

export interface ProjectLinks {
  github?: string;
  liveDemo?: string;
  website?: string;
  companyWebsite?: string;
  clientWebsite?: string;
  documentation?: string;
  apiDocumentation?: string;
  appStore?: string;
  playStore?: string;
  videoDemo?: string;
  other?: ProjectOtherLink[];
}

export interface ProjectVisibility {
  showCompanyName: boolean;
  showClientName?: boolean;
  showGithub: boolean;
  showLiveDemo: boolean;
  showWebsite?: boolean;
  showCompanyWebsite?: boolean;
  showClientWebsite?: boolean;
  showDocumentation?: boolean;
  showApiDocumentation?: boolean;
  showAppStore?: boolean;
  showPlayStore?: boolean;
  showVideoDemo?: boolean;
  showOtherLinks?: boolean;
  showScreenshots?: boolean;
  showConfidentialityNotice: boolean;
}

export interface ProjectConfidentiality {
  isConfidential: boolean;
  notice: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export type ProjectIconKey =
  | 'building'
  | 'home'
  | 'package'
  | 'chart'
  | 'shield'
  | 'vote'
  | 'globe';

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  projectType: ProjectType;
  role: string;
  timeline?: string;
  companyName?: string;
  clientName?: string;
  description: string;
  responsibilities?: string[];
  features: string[];
  technologies: string[];
  screenshots?: ProjectScreenshot[];
  icon: ProjectIconKey;
  color: string;
  tint: string;
  links: ProjectLinks;
  visibility: ProjectVisibility;
  confidentiality: ProjectConfidentiality;
}

export interface ProjectTypeMeta {
  label: string;
  filterLabel: string;
  badgeClass: string;
}

export const PROJECT_TYPE_META: Record<ProjectType, ProjectTypeMeta> = {
  personal: {
    label: 'Personal Project',
    filterLabel: 'Personal',
    badgeClass:
      'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/80',
  },
  company: {
    label: 'Company Project',
    filterLabel: 'Company',
    badgeClass:
      'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/80',
  },
  client: {
    label: 'Client Project',
    filterLabel: 'Client',
    badgeClass:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/80',
  },
  freelance: {
    label: 'Freelance Project',
    filterLabel: 'Freelance',
    badgeClass:
      'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/80',
  },
  'open-source': {
    label: 'Open Source',
    filterLabel: 'Open Source',
    badgeClass:
      'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800/80',
  },
  academic: {
    label: 'Academic Project',
    filterLabel: 'Academic',
    badgeClass:
      'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/80',
  },
  confidential: {
    label: 'Confidential Project',
    filterLabel: 'Confidential',
    badgeClass:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/80',
  },
};

export const DEFAULT_CONFIDENTIALITY_NOTICE =
  'This project was developed as part of my professional experience. Due to company confidentiality policies, source code and private application access are not publicly available.';

/**
 * Portfolio Projects Registry
 *
 * Every project independently controls:
 * - `projectType`: badge and filtering category
 * - `links`: all external URLs are optional (only valid http/https URLs render)
 * - `visibility`: explicit per-project flags controlling what appears on cards and detail modals
 * - `confidentiality`: hides private repo/app links and optionally displays a notice
 */
export const PROJECTS: Project[] = [
  {
    slug: 'real-estate-crm',
    title: 'Real Estate CRM',
    subtitle: 'Standalone and Lite · July 2026 – Present',
    projectType: 'company',
    role: 'Web Developer (Semester 7 Industry Internship)',
    timeline: 'July 2026 – Present',
    companyName: 'The Insomniacs',
    description:
      'Live real estate CRM developed and maintained during my Semester 7 Industry Internship at The Insomniacs. Covers full-stack feature development, bug fixes, automated testing, and multi-client production deployments.',
    responsibilities: [
      'Develop and maintain frontend and backend features using React.js, Node.js, and MongoDB.',
      'Integrate REST APIs, investigate production issues, and improve application performance.',
      'Build automated Playwright, Python, and JavaScript test scripts alongside Postman API testing.',
      'Manage Coolify deployments with dedicated domains and separate client URLs.',
    ],
    features: [
      'Frontend and backend feature development and maintenance',
      'REST API integration, bug fixing, and performance improvements',
      'Automated testing with Playwright, Python, and JavaScript scripts',
      'Coolify deployments with dedicated domains and client URLs',
    ],
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Playwright', 'Coolify'],
    icon: 'building',
    color: 'from-blue-600 to-indigo-600',
    tint: 'bg-blue-50/70 dark:bg-slate-800/70',
    links: {
      github: '',
      liveDemo: '',
      website: '',
      companyWebsite: '',
      clientWebsite: '',
      documentation: '',
      apiDocumentation: '',
      appStore: '',
      playStore: '',
      videoDemo: '',
      other: [],
    },
    visibility: {
      showCompanyName: true,
      showClientName: false,
      showGithub: false,
      showLiveDemo: false,
      showWebsite: false,
      showCompanyWebsite: false,
      showDocumentation: false,
      showApiDocumentation: false,
      showVideoDemo: false,
      showScreenshots: false,
      showConfidentialityNotice: true,
    },
    confidentiality: {
      isConfidential: true,
      notice: DEFAULT_CONFIDENTIALITY_NOTICE,
    },
  },
  {
    slug: 'moventra-real-estate-crm',
    title: 'Moventra – Real Estate CRM for Brokers',
    subtitle: 'Personal Full-Stack Build',
    projectType: 'personal',
    role: 'Full Stack Developer',
    description:
      'Independently built real estate CRM tailored for brokers to streamline day-to-day sales pipelines, property inventories, and client relationships in one unified platform.',
    features: [
      'Property management and listing organization',
      'Lead tracking and pipeline status management',
      'Client management with detailed profiles',
      'Scheduled follow-up workflows for brokers',
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'REST APIs'],
    icon: 'home',
    color: 'from-indigo-600 to-purple-600',
    tint: 'bg-indigo-50/60 dark:bg-slate-800/70',
    links: {
      github: 'https://github.com/akshayG2110',
      liveDemo: '',
      website: '',
      documentation: '',
      apiDocumentation: '',
      videoDemo: '',
      other: [],
    },
    visibility: {
      showCompanyName: false,
      showGithub: true,
      showLiveDemo: false,
      showWebsite: false,
      showDocumentation: false,
      showApiDocumentation: false,
      showVideoDemo: false,
      showScreenshots: false,
      showConfidentialityNotice: false,
    },
    confidentiality: {
      isConfidential: false,
      notice: '',
    },
  },
  {
    slug: 'organization-asset-management-system',
    title: 'Organization Asset Management System',
    subtitle: 'Personal Prototype',
    projectType: 'personal',
    role: 'Full Stack Developer',
    description:
      'A prototype system built to help organizations register, allocate, and track assets efficiently across teams and departments.',
    features: [
      'Centralized asset registration workflow',
      'Allocation tracking across users and teams',
      'Organizational asset management overview',
    ],
    technologies: ['Full-Stack Web', 'Asset Tracking', 'Database Design'],
    icon: 'package',
    color: 'from-blue-600 to-purple-600',
    tint: 'bg-blue-50/60 dark:bg-slate-800/70',
    links: {
      github: 'https://github.com/akshayG2110',
      liveDemo: '',
      website: '',
      documentation: '',
      videoDemo: '',
      other: [],
    },
    visibility: {
      showCompanyName: false,
      showGithub: true,
      showLiveDemo: false,
      showWebsite: false,
      showDocumentation: false,
      showVideoDemo: false,
      showScreenshots: false,
      showConfidentialityNotice: false,
    },
    confidentiality: {
      isConfidential: false,
      notice: '',
    },
  },
  {
    slug: 'adapt-autonomous-data-analysis-toolkit',
    title: 'ADAPT – Autonomous Data Analysis Toolkit',
    subtitle: 'Personal Python Toolkit',
    projectType: 'personal',
    role: 'Developer',
    description:
      'An end-to-end toolkit designed for streamlining data processing, interactive visualization, automated exploratory analysis, and predictive modeling.',
    features: [
      'Automated data processing and cleaning pipeline',
      'Insightful data visualization support',
      'Automated analysis and predictive modeling workflows',
    ],
    technologies: ['Python', 'Data Analysis', 'Visualization', 'Modeling'],
    icon: 'chart',
    color: 'from-indigo-600 to-violet-600',
    tint: 'bg-indigo-50/60 dark:bg-slate-800/70',
    links: {
      github: 'https://github.com/akshayG2110',
      liveDemo: '',
      website: '',
      documentation: '',
      videoDemo: '',
      other: [],
    },
    visibility: {
      showCompanyName: false,
      showGithub: true,
      showLiveDemo: false,
      showWebsite: false,
      showDocumentation: false,
      showVideoDemo: false,
      showScreenshots: false,
      showConfidentialityNotice: false,
    },
    confidentiality: {
      isConfidential: false,
      notice: '',
    },
  },
  {
    slug: 'instagram-spam-account-detection',
    title: 'Instagram Spam Account Detection',
    subtitle: 'Academic ML Project · Sem-2',
    projectType: 'academic',
    role: 'Student Developer',
    timeline: 'Semester 2',
    description:
      'A machine learning system developed to identify spam and fake Instagram accounts through structured data analysis and classification.',
    features: [
      'Data analysis of account behavior patterns',
      'Classification model for spam account detection',
      'Focused on improving account screening accuracy',
    ],
    technologies: ['Python', 'Machine Learning', 'Data Analysis', 'Classification'],
    icon: 'shield',
    color: 'from-violet-600 to-purple-600',
    tint: 'bg-violet-50/60 dark:bg-slate-800/70',
    links: {
      github: 'https://github.com/akshayG2110',
      liveDemo: '',
      website: '',
      documentation: '',
      videoDemo: '',
      other: [],
    },
    visibility: {
      showCompanyName: false,
      showGithub: true,
      showLiveDemo: false,
      showWebsite: false,
      showDocumentation: false,
      showVideoDemo: false,
      showScreenshots: false,
      showConfidentialityNotice: false,
    },
    confidentiality: {
      isConfidential: false,
      notice: '',
    },
  },
  {
    slug: 'online-voting-system',
    title: 'Online Voting System',
    subtitle: 'Academic Web Project',
    projectType: 'academic',
    role: 'Student Developer',
    description:
      'A digital voting platform designed with a focus on security, accessibility, and user experience, featuring authentication, real-time counting, and admin controls.',
    features: [
      'Secure user authentication and authorization',
      'Real-time vote counting and reporting',
      'Admin dashboard for election management',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    icon: 'vote',
    color: 'from-blue-600 to-indigo-600',
    tint: 'bg-blue-50/60 dark:bg-slate-800/70',
    links: {
      github: 'https://github.com/akshayG2110',
      liveDemo: '',
      website: '',
      documentation: '',
      videoDemo: '',
      other: [],
    },
    visibility: {
      showCompanyName: false,
      showGithub: true,
      showLiveDemo: false,
      showWebsite: false,
      showDocumentation: false,
      showVideoDemo: false,
      showScreenshots: false,
      showConfidentialityNotice: false,
    },
    confidentiality: {
      isConfidential: false,
      notice: '',
    },
  },
  {
    slug: 'akshay-gohel-portfolio',
    title: 'Akshay Gohel – Developer Portfolio',
    subtitle: 'Personal SEO-Optimized Portfolio Website',
    projectType: 'personal',
    role: 'Full Stack Developer & Designer',
    description:
      'My personal portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion to showcase production experience, projects, services, and contact workflows with strong technical SEO and performance.',
    responsibilities: [
      'Designed a responsive dark/light UI with accessible navigation and Framer Motion transitions.',
      'Implemented JSON-LD structured data (Person, WebSite, ProfessionalService, FAQPage), Open Graph, sitemap, robots.txt, and llms.txt.',
      'Built a dynamic Smart Project Links system with per-project visibility, URL validation, and confidential project handling.',
      'Optimized bundle splitting, lazy-loaded EmailJS contact form, and deployed on Vercel with security and caching headers.',
    ],
    features: [
      'Smart project showcase with type filtering, detail modals, and conditional links',
      'Technical SEO setup with JSON-LD schema, canonical metadata, and social previews',
      'Code-split Vite build with lazy-loaded EmailJS contact form and WhatsApp CTA',
      'Responsive dark/light mode with accessible keyboard navigation and skip links',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    icon: 'globe',
    color: 'from-blue-600 to-cyan-600',
    tint: 'bg-sky-50/70 dark:bg-slate-800/70',
    links: {
      github: 'https://github.com/akshayG2110/Akshay-Gohel-Portfolio',
      liveDemo: 'https://akshay-gohel-portfolio.vercel.app/',
      website: '',
      documentation: '',
      videoDemo: '',
      other: [],
    },
    visibility: {
      showCompanyName: false,
      showGithub: true,
      showLiveDemo: true,
      showWebsite: false,
      showDocumentation: false,
      showVideoDemo: false,
      showScreenshots: false,
      showConfidentialityNotice: false,
    },
    confidentiality: {
      isConfidential: false,
      notice: '',
    },
  },
];
