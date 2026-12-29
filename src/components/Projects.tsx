import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Building2,
  Home,
  Package,
  BarChart3,
  Shield,
  Vote,
  Lock,
} from 'lucide-react';

type ProjectCategory = 'All' | 'Industry' | 'Personal' | 'Academic';

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const categories: ProjectCategory[] = ['All', 'Industry', 'Personal', 'Academic'];

  const projects = [
    {
      title: 'Real Estate CRM',
      subtitle: 'Standalone and Lite · The Insomniacs · July 2026 – Present',
      badge: 'Industry Project',
      category: 'Industry' as const,
      description:
        'Live real estate CRM developed and maintained during my Semester 7 Industry Internship at The Insomniacs. Covers full-stack feature development, bug fixes, automated testing, and multi-client production deployments.',
      icon: Building2,
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Playwright', 'Coolify'],
      features: [
        'Frontend and backend feature development and maintenance',
        'REST API integration, bug fixing, and performance improvements',
        'Automated testing with Playwright, Python, and JavaScript scripts',
        'Coolify deployments with dedicated domains and client URLs',
      ],
      githubUrl: null,
      liveUrl: '#',
      color: 'from-blue-600 to-indigo-600',
      tint: 'bg-blue-50/70 dark:bg-slate-800/70',
    },
    {
      title: 'Moventra – Real Estate CRM for Brokers',
      subtitle: 'Personal Full-Stack Build',
      badge: 'Personal Project',
      category: 'Personal' as const,
      description:
        'Independently built real estate CRM tailored for brokers to streamline day-to-day sales pipelines, property inventories, and client relationships in one unified platform.',
      icon: Home,
      technologies: ['React', 'Node.js', 'MongoDB', 'REST APIs'],
      features: [
        'Property management and listing organization',
        'Lead tracking and pipeline status management',
        'Client management with detailed profiles',
        'Scheduled follow-up workflows for brokers',
      ],
      githubUrl: 'https://github.com/akshayG2110',
      liveUrl: '#',
      color: 'from-indigo-600 to-purple-600',
      tint: 'bg-indigo-50/60 dark:bg-slate-800/70',
    },
    {
      title: 'Organization Asset Management System',
      subtitle: 'Personal Prototype',
      badge: 'Personal Project',
      category: 'Personal' as const,
      description:
        'A prototype system built to help organizations register, allocate, and track assets efficiently across teams and departments.',
      icon: Package,
      technologies: ['Full-Stack Web', 'Asset Tracking', 'Database Design'],
      features: [
        'Centralized asset registration workflow',
        'Allocation tracking across users and teams',
        'Organizational asset management overview',
      ],
      githubUrl: 'https://github.com/akshayG2110',
      liveUrl: '#',
      color: 'from-blue-600 to-purple-600',
      tint: 'bg-blue-50/60 dark:bg-slate-800/70',
    },
    {
      title: 'ADAPT – Autonomous Data Analysis Toolkit',
      subtitle: 'Personal Python Toolkit',
      badge: 'Personal Project',
      category: 'Personal' as const,
      description:
        'An end-to-end toolkit designed for streamlining data processing, interactive visualization, automated exploratory analysis, and predictive modeling.',
      icon: BarChart3,
      technologies: ['Python', 'Data Analysis', 'Visualization', 'Modeling'],
      features: [
        'Automated data processing and cleaning pipeline',
        'Insightful data visualization support',
        'Automated analysis and predictive modeling workflows',
      ],
      githubUrl: 'https://github.com/akshayG2110',
      liveUrl: '#',
      color: 'from-indigo-600 to-violet-600',
      tint: 'bg-indigo-50/60 dark:bg-slate-800/70',
    },
    {
      title: 'Instagram Spam Account Detection',
      subtitle: 'Academic ML Project · Sem-2',
      badge: 'Academic Project',
      category: 'Academic' as const,
      description:
        'A machine learning system developed to identify spam and fake Instagram accounts through structured data analysis and classification.',
      icon: Shield,
      technologies: ['Python', 'Machine Learning', 'Data Analysis', 'Classification'],
      features: [
        'Data analysis of account behavior patterns',
        'Classification model for spam account detection',
        'Focused on improving account screening accuracy',
      ],
      githubUrl: 'https://github.com/akshayG2110',
      liveUrl: '#',
      color: 'from-violet-600 to-purple-600',
      tint: 'bg-violet-50/60 dark:bg-slate-800/70',
    },
    {
      title: 'Online Voting System',
      subtitle: 'Academic Web Project',
      badge: 'Academic Project',
      category: 'Academic' as const,
      description:
        'A digital voting platform designed with a focus on security, accessibility, and user experience, featuring authentication, real-time counting, and admin controls.',
      icon: Vote,
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      features: [
        'Secure user authentication and authorization',
        'Real-time vote counting and reporting',
        'Admin dashboard for election management',
      ],
      githubUrl: 'https://github.com/akshayG2110',
      liveUrl: '#',
      color: 'from-blue-600 to-indigo-600',
      tint: 'bg-blue-50/60 dark:bg-slate-800/70',
    },
  ];

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="scroll-mt-16 py-16 lg:py-20 bg-white dark:bg-slate-950 border-t border-gray-200/60 dark:border-slate-800/80 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-5" />
          <p className="text-lg sm:text-xl text-gray-600 dark:text-slate-400 max-w-3xl mx-auto">
            Production CRM systems, personal full-stack builds, data toolkits, and academic projects
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative px-5 py-2.5 min-h-[44px] inline-flex items-center justify-center rounded-full text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-700 dark:text-slate-300 bg-gray-100 dark:bg-slate-900 border border-gray-200/80 dark:border-slate-800 hover:bg-gray-200 dark:hover:bg-slate-800'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                whileHover={{ y: -4 }}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col"
              >
                {/* Project Header */}
                <div className={`${project.tint} p-5 sm:p-6 border-b border-gray-200/60 dark:border-slate-800`}>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div className="flex items-start space-x-3.5 min-w-0">
                      <div className={`p-3 bg-gradient-to-r ${project.color} rounded-xl flex-shrink-0 shadow-sm`}>
                        <project.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white leading-snug">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-400 mt-1">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="self-start px-3 py-1 bg-white dark:bg-slate-900 border border-gray-200/80 dark:border-slate-700 text-xs font-semibold rounded-full text-gray-700 dark:text-slate-200 whitespace-nowrap">
                      {project.badge}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-white/90 dark:bg-slate-900/90 border border-gray-200/60 dark:border-slate-700/70 text-xs font-medium rounded-full text-gray-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="text-sm sm:text-base text-gray-700 dark:text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    <ul className="space-y-1.5">
                      {project.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-start space-x-2.5 text-gray-600 dark:text-slate-400 text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className={`w-1.5 h-1.5 mt-2 bg-gradient-to-r ${project.color} rounded-full flex-shrink-0`}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100 dark:border-slate-800">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 px-4 py-2 min-h-[40px] bg-gray-900 dark:bg-slate-800 text-white border border-transparent dark:border-slate-700 rounded-lg hover:bg-gray-800 dark:hover:bg-slate-700 transition-colors duration-200 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        <span>View on GitHub</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center space-x-2 px-4 py-2 min-h-[40px] bg-gray-100 dark:bg-slate-800/80 text-gray-600 dark:text-slate-300 border border-gray-200/70 dark:border-slate-700 rounded-lg text-sm font-medium">
                        <Lock className="w-4 h-4" aria-hidden="true" />
                        <span>Private Company Project</span>
                      </span>
                    )}

                    {project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center space-x-2 px-4 py-2 min-h-[40px] bg-gradient-to-r ${project.color} text-white rounded-lg hover:shadow-md transition-all duration-200 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500`}
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="bg-gradient-to-r from-blue-700 to-purple-700 rounded-2xl p-6 sm:p-8 text-white shadow-md">
            <h3 className="text-xl sm:text-2xl font-bold mb-2">Want to see more?</h3>
            <p className="text-blue-100 mb-5 text-base sm:text-lg">
              Explore more repositories and ongoing work on GitHub
            </p>
            <a
              href="https://github.com/akshayG2110"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-7 py-3 min-h-[44px] bg-white text-blue-700 font-semibold rounded-full hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-700"
            >
              <Github className="w-5 h-5" aria-hidden="true" />
              <span>Visit GitHub</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
