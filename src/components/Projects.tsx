import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  Building2,
  Home,
  Package,
  BarChart3,
  Shield,
  Vote,
  Lock,
  ArrowUpRight,
  Globe,
} from 'lucide-react';
import {
  PROJECTS,
  PROJECT_TYPE_META,
  type Project,
  type ProjectIconKey,
  type ProjectType,
} from '../data/projects';
import {
  getApprovedOrganizationLabel,
  getVisibleProjectLinks,
  shouldShowConfidentialityNotice,
} from '../utils/projectLinks';
import ProjectLinks from './ProjectLinks';
import ProjectDetailModal from './ProjectDetailModal';

const PROJECT_ICON_MAP: Record<ProjectIconKey, React.ComponentType<{ className?: string }>> = {
  building: Building2,
  home: Home,
  package: Package,
  chart: BarChart3,
  shield: Shield,
  vote: Vote,
  globe: Globe,
};

type ProjectFilter = 'all' | ProjectType;

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Build filter tabs dynamically from project types present in PROJECTS
  const filterTabs = useMemo<{ value: ProjectFilter; label: string }[]>(() => {
    const presentTypes = Array.from(new Set(PROJECTS.map((p) => p.projectType)));
    return [
      { value: 'all', label: 'All' },
      ...presentTypes.map((type) => ({
        value: type,
        label: PROJECT_TYPE_META[type].filterLabel,
      })),
    ];
  }, []);

  // Support deep-linking to a project detail modal via #project-<slug>
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project-')) {
        const slug = hash.replace('#project-', '');
        const match = PROJECTS.find((p) => p.slug === slug);
        if (match) setSelectedProject(match);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    window.history.replaceState(null, '', `#project-${project.slug}`);
  };

  const closeProject = () => {
    setSelectedProject(null);
    if (window.location.hash.startsWith('#project-')) {
      window.history.replaceState(null, '', '#projects');
    }
  };

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.projectType === activeFilter);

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

        {/* Project Type Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by type"
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.value;
            return (
              <button
                key={tab.value}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.value)}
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
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const Icon = PROJECT_ICON_MAP[project.icon];
              const typeMeta = PROJECT_TYPE_META[project.projectType];
              const visibleLinks = getVisibleProjectLinks(project);
              const organizationLabel = getApprovedOrganizationLabel(project);
              const hasConfidentialNotice = shouldShowConfidentialityNotice(project);

              return (
                <motion.article
                  key={project.slug}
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
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white leading-snug">
                            {project.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-gray-600 dark:text-slate-400 mt-1">
                            {organizationLabel ? `${organizationLabel} · ` : ''}
                            {project.subtitle}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`self-start px-3 py-1 border text-xs font-semibold rounded-full whitespace-nowrap ${typeMeta.badgeClass}`}
                      >
                        {typeMeta.label}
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

                    {/* Card Actions: View Full Details (primary) + compact GitHub / Live icon buttons */}
                    <div className="flex items-center justify-between gap-3 pt-4 border-t border-gray-100 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => openProject(project)}
                        className={`inline-flex items-center space-x-1.5 px-4 py-2 min-h-[40px] bg-gradient-to-r ${project.color} text-white rounded-lg hover:shadow-md transition-all duration-200 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500`}
                      >
                        <span>View Full Details</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      {visibleLinks.length > 0 ? (
                        <ProjectLinks
                          links={visibleLinks.slice(0, 2)}
                          accentGradient={project.color}
                          iconOnly
                        />
                      ) : hasConfidentialNotice ? (
                        <span
                          title="Private / Confidential Project"
                          className="inline-flex items-center space-x-1.5 px-3 py-2 min-h-[40px] bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/70 rounded-lg text-xs font-medium"
                        >
                          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Confidential</span>
                        </span>
                      ) : null}
                    </div>
                  </div>
                </motion.article>
              );
            })}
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

      {/* Dynamic Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        icon={selectedProject ? PROJECT_ICON_MAP[selectedProject.icon] : null}
        onClose={closeProject}
      />
    </section>
  );
};

export default Projects;
