import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Briefcase, FolderGit2, Layers, User } from 'lucide-react';
import { PROJECTS } from '../data/projects';

type FAQCategoryId = 'about' | 'services' | 'projects' | 'hiring';

interface FAQLink {
  label: string;
  href: string;
}

interface FAQItem {
  id: string;
  category: FAQCategoryId;
  question: string;
  answer: string;
  points?: string[];
  followUp?: string;
  link?: FAQLink;
}

interface FAQCategory {
  id: FAQCategoryId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const FAQ_CATEGORIES: FAQCategory[] = [
  { id: 'about', label: 'About Me', icon: User },
  { id: 'services', label: 'Services & Development', icon: Layers },
  { id: 'projects', label: 'Projects & Experience', icon: FolderGit2 },
  { id: 'hiring', label: 'Hiring & Contact', icon: Briefcase },
];

const FAQ: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<FAQCategoryId>('about');
  const [openId, setOpenId] = useState<string | null>('background');

  const faqs = useMemo<FAQItem[]>(
    () => [
      // A. About Me
      {
        id: 'background',
        category: 'about',
        question: 'What is your background and experience?',
        answer:
          "I'm a Full Stack Web Developer based in Bhavnagar, Gujarat, India, currently pursuing a BCA (Honors in Mobile Application Development) at Gyanmanjari Innovative University (GMIU), graduating in 2027. Alongside my studies, I work on a live real estate CRM at The Insomniacs—handling feature development, REST API integration, automated testing, and Coolify deployments.",
        link: { label: 'Read more in About', href: '#about' },
      },
      {
        id: 'tech-stack',
        category: 'about',
        question: 'What technologies and programming languages do you work with?',
        answer:
          'I choose tools based on project requirements, with hands-on experience across:',
        points: [
          'Languages — JavaScript, TypeScript, Python, HTML, and CSS.',
          'Frontend — React.js, Tailwind CSS, Bootstrap, and responsive mobile-first UI.',
          'Backend & Database — Node.js, REST APIs, and MongoDB.',
          'Testing & Tools — Postman, Playwright (in progress), Python/JS test scripts, Coolify, Git, and GitHub.',
        ],
        link: { label: 'View full Skills section', href: '#skills' },
      },
      {
        id: 'education',
        category: 'about',
        question: 'What is your educational background?',
        answer:
          'I am currently pursuing a Bachelor of Computer Applications (BCA) with Honors in Mobile Application Development at Gyanmanjari Innovative University (GMIU), Bhavnagar (2023–2027 expected), with a CGPA of 7.31/10 through Semester 6.',
        followUp:
          'Before college, I completed Higher Secondary (Commerce) at Shree P M Secondary and Higher Secondary School, Bhavnagar (2021–2022).',
      },

    // B. Services & Development
    {
      id: 'services-offered',
        category: 'services',
          question: 'What web development services do you offer?',
            answer:
      'I focus on practical, maintainable web development rather than agency-style general IT services:',
        points: [
          'Responsive Business Websites — mobile-first layouts with SEO metadata, social previews, and contact/WhatsApp setup.',
          'React & TypeScript Frontends — reusable components, light/dark mode, accessible UX, and REST API integration.',
          'Full-Stack Web Applications — CRMs, dashboards, and admin portals built with Node.js and MongoDB.',
          'Testing, QA & Deployment — Postman API checks, Playwright/Python/JS test scripts, and multi-domain Coolify deployments.',
        ],
          link: { label: 'Explore Services', href: '#services' },
    },
    {
      id: 'build-from-scratch',
        category: 'services',
          question: 'Can you develop a complete web application from scratch?',
            answer:
      'Yes. I can handle the full development workflow—understanding requirements, breaking them into tasks, building the responsive frontend and Node.js/MongoDB backend, integrating REST APIs, running functional and automated checks, and deploying to production.',
      },
    {
      id: 'custom-crm',
        category: 'services',
          question: 'Can you develop custom CRM or management systems?',
            answer:
      'Yes. Business management tools are one of my strongest areas. I actively maintain a live real estate CRM at work and have independently built Moventra (a real estate CRM for brokers) along with an Organization Asset Management System prototype covering lead tracking, client records, property/asset management, and follow-up workflows.',
        link: { label: 'See CRM projects', href: '#projects' },
    },
    {
      id: 'bugs-features-deploy',
        category: 'services',
          question: 'Can you fix bugs, add features, or deploy an existing web app?',
            answer:
      'Yes. I regularly work on existing, live codebases—debugging frontend and backend issues, integrating REST APIs, adding new features, and running Postman/Playwright checks before release. I also handle deployments and ongoing maintenance on Coolify, including dedicated domains and separate client URLs on shared servers.',
      },

    // C. Projects & Experience
    {
      id: 'project-types',
        category: 'projects',
          question: 'What types of projects have you developed?',
            answer: `My portfolio features ${PROJECTS.length} projects across company, personal, and academic categories—including a live real estate CRM, Moventra (CRM for brokers), an Organization Asset Management System, the ADAPT data analysis toolkit, Instagram Spam Account Detection, an Online Voting System, and this developer portfolio.`,
              link: { label: 'Browse all projects', href: '#projects' },
    },
    {
      id: 'source-code-demos',
        category: 'projects',
          question: 'Can I see your source code and live project demonstrations?',
            answer:
      'Yes, wherever projects are allowed to be shared publicly. Personal and open projects can include GitHub repositories and live demo links inside their project cards, while company or client work (such as the live real estate CRM) stays private due to confidentiality and ownership restrictions.',
        link: { label: 'Open Projects section', href: '#projects' },
    },

    // D. Hiring & Contact
    {
      id: 'availability',
        category: 'hiring',
          question: 'Are you available for freelance projects or full-time opportunities?',
            answer:
      'Yes. I am open to practical freelance web development projects for businesses and startups, as well as internships and full-time junior full-stack developer roles—either remote or based in Gujarat. Availability depends on scope and schedule, and inquiries usually receive a reply within 24 hours.',
      },
    {
      id: 'timeline',
        category: 'hiring',
          question: 'How long does it take to build a responsive business website?',
            answer:
      'A standard 3–5 page mobile-first business website typically takes 1–2 weeks from the time final content and requirements are ready through launch. That includes responsive testing across phone and desktop, SEO metadata, social preview cards, and contact or WhatsApp setup.',
        followUp:
      'Larger full-stack web apps, custom dashboards, and complex integrations are scoped separately based on requirements.',
      },
    {
      id: 'contact',
        category: 'hiring',
          question: 'How can I contact you for a project or job opportunity?',
            answer:
      'You can send a message through the contact form below, email me at akshaygohel909@gmail.com, or reach out via WhatsApp / phone at +91 9426703597.',
        followUp:
      'Sharing a quick summary of your role, project goals, required features, or timeline helps me respond with a clearer answer or estimate. I reply within 24 hours.',
        link: { label: 'Go to Contact section', href: '#contact' },
    },
    ],
[]
  );

const categoryCounts = useMemo(() => {
  const counts: Record<FAQCategoryId, number> = {
    about: 0,
    services: 0,
    projects: 0,
    hiring: 0,
  };
  for (const item of faqs) {
    counts[item.category] += 1;
  }
  return counts;
}, [faqs]);

const visibleFaqs = useMemo(
  () => faqs.filter((item) => item.category === activeCategory),
  [faqs, activeCategory]
);

const handleCategoryChange = (categoryId: FAQCategoryId) => {
  setActiveCategory(categoryId);
  const firstInCategory = faqs.find((item) => item.category === categoryId);
  setOpenId(firstInCategory ? firstInCategory.id : null);
};

const toggleItem = (id: string) => {
  setOpenId((prev) => (prev === id ? null : id));
};

const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
};

return (
  <section
    id="faq"
    className="scroll-mt-16 py-16 lg:py-20 bg-gray-50 dark:bg-slate-900 border-t border-gray-200/60 dark:border-slate-800/80 relative overflow-hidden"
  >
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Frequently Asked Questions
        </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-5" />
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Quick answers about my background, development skills, projects, services, and availability
          </p>
      </motion.div>

          {/* Category Filter Tabs */ }
          <div
            role="tablist"
            aria-label="FAQ categories"
            className="flex flex-wrap justify-center gap-2 mb-8"
          >
            {FAQ_CATEGORIES.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
              <button
                key={category.id}
                role="tab"
                type="button"
                id={`faq-tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`faq-tabpanel-${category.id}`}
                onClick={() => handleCategoryChange(category.id)}
                className={`relative px-4 py-2.5 min-h-[44px] inline-flex items-center gap-2 rounded-full text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-700 dark:text-slate-300 bg-white dark:bg-slate-800/80 border border-gray-200/80 dark:border-slate-700/80 hover:bg-gray-100 dark:hover:bg-slate-700/70'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFaqCategory"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 shadow-sm"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10 flex-shrink-0" aria-hidden="true" />
                <span className="relative z-10">{category.label}</span>
                <span
                  className={`relative z-10 text-xs px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300'
                  }`}
                >
          { categoryCounts[category.id] }
                </span>
    </button>
    );
          })}
  </div>

        {/* Categorized Accordion Panel */ }
<div
  role="tabpanel"
  id={`faq-tabpanel-${activeCategory}`}
  aria-labelledby={`faq-tab-${activeCategory}`}
  className="space-y-3.5"
>
  <AnimatePresence mode="wait" initial={false}>
    <motion.div
      key={activeCategory}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="space-y-3.5"
    >
      {visibleFaqs.map((faq) => {
        const isOpen = openId === faq.id;
        const panelId = `faq-panel-${faq.id}`;
        const buttonId = `faq-button-${faq.id}`;

        return (
          <div
            key={faq.id}
            className="bg-white dark:bg-slate-800/80 rounded-2xl border border-gray-200/80 dark:border-slate-700/80 overflow-hidden shadow-sm"
          >
            <button
              id={buttonId}
              type="button"
              onClick={() => toggleItem(faq.id)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left font-semibold text-gray-900 dark:text-white hover:bg-gray-100/70 dark:hover:bg-gray-700/50 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
            >
              <span className="text-base sm:text-lg leading-snug">{faq.question}</span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="flex-shrink-0 text-blue-600 dark:text-blue-400"
                aria-hidden="true"
              >
                <ChevronDown className="w-5 h-5" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-5 pt-3 text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base border-t border-gray-200/60 dark:border-gray-700/60 space-y-3">
                    <p>{faq.answer}</p>

                    {faq.points && (
                      <ul className="space-y-2 pl-1">
                        {faq.points.map((point) => {
                          const [title, detail] = point.split(' — ');
                          return (
                            <li key={title} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex-shrink-0"
                              />
                              <span>
                                <strong className="font-semibold text-gray-900 dark:text-white">
                                  {title}
                                </strong>
                                {detail ? ` — ${detail}` : ''}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    {faq.followUp && <p>{faq.followUp}</p>}

                    {faq.link && (
                      <p className="pt-1">
                        <a
                          href={faq.link.href}
                          onClick={(e) => scrollToSection(e, faq.link!.href)}
                          className="inline-flex items-center font-semibold text-blue-600 dark:text-blue-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors underline underline-offset-4 decoration-blue-600/40 hover:decoration-purple-600/60"
                        >
                          {faq.link.label} →
                        </a>
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </motion.div>
  </AnimatePresence>
</div>
      </div >
    </section >
  );
};

export default FAQ;
