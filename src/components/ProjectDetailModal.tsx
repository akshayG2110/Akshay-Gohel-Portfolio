import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Briefcase, Calendar, Building2, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { PROJECT_TYPE_META, type Project } from '../data/projects';
import {
  getApprovedOrganizationLabel,
  getVisibleProjectLinks,
  getVisibleScreenshots,
  shouldShowConfidentialityNotice,
} from '../utils/projectLinks';
import ProjectLinks from './ProjectLinks';

interface ProjectDetailModalProps {
  project: Project | null;
  icon: React.ComponentType<{ className?: string }> | null;
  onClose: () => void;
}

const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  icon: IconComponent,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const visibleLinks = project ? getVisibleProjectLinks(project) : [];
  const visibleScreenshots = project ? getVisibleScreenshots(project) : [];
  const showNotice = project ? shouldShowConfidentialityNotice(project) : false;
  const organizationLabel = project ? getApprovedOrganizationLabel(project) : null;
  const typeMeta = project ? PROJECT_TYPE_META[project.projectType] : null;

  return (
    <AnimatePresence>
      {project && typeMeta && (
        <motion.div
          key="project-detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            key={project.slug}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-title"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-2xl overflow-hidden my-auto"
          >
            {/* Header */}
            <div className={`${project.tint} p-5 sm:p-7 border-b border-gray-200/70 dark:border-slate-800`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start space-x-3.5 min-w-0">
                  {IconComponent && (
                    <div className={`p-3 bg-gradient-to-r ${project.color} rounded-xl flex-shrink-0 shadow-sm`}>
                      <IconComponent className="w-6 h-6 text-white" aria-hidden="true" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span
                        className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${typeMeta.badgeClass}`}
                      >
                        {typeMeta.label}
                      </span>
                      {project.confidentiality.isConfidential &&
                        project.projectType !== 'confidential' && (
                          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 text-xs font-semibold rounded-full border bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/80">
                            <Lock className="w-3 h-3" aria-hidden="true" />
                            <span>Confidential</span>
                          </span>
                        )}
                    </div>
                    <h3
                      id="project-detail-title"
                      className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white leading-snug"
                    >
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-slate-400 mt-1">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-full bg-white/90 dark:bg-slate-800 text-gray-700 dark:text-slate-200 border border-gray-200/80 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 flex-shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Meta strip: Role, Organization (if approved), Timeline */}
              <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-xs sm:text-sm text-gray-700 dark:text-slate-300">
                <span className="inline-flex items-center space-x-1.5">
                  <Briefcase className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>{project.role}</span>
                </span>
                {organizationLabel && (
                  <span className="inline-flex items-center space-x-1.5">
                    <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                    <span>{organizationLabel}</span>
                  </span>
                )}
                {project.timeline && (
                  <span className="inline-flex items-center space-x-1.5">
                    <Calendar className="w-4 h-4 text-purple-600 dark:text-purple-400" aria-hidden="true" />
                    <span>{project.timeline}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-5 sm:p-7 space-y-6">
              {/* Overview */}
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-2">
                  Overview
                </h4>
                <p className="text-sm sm:text-base text-gray-700 dark:text-slate-300 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Confidentiality Notice (only shown when explicitly enabled) */}
              {showNotice && (
                <div
                  role="note"
                  className="flex items-start space-x-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 text-amber-900 dark:text-amber-200"
                >
                  <Lock className="w-5 h-5 mt-0.5 flex-shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  <p className="text-sm leading-relaxed">{project.confidentiality.notice}</p>
                </div>
              )}

              {/* Technologies */}
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-2.5">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-100 dark:bg-slate-800 border border-gray-200/80 dark:border-slate-700 text-xs sm:text-sm font-medium rounded-full text-gray-800 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Responsibilities (when present) */}
              {project.responsibilities && project.responsibilities.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-2.5">
                    Role &amp; Technical Contributions
                  </h4>
                  <ul className="space-y-2">
                    {project.responsibilities.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start space-x-2.5 text-sm sm:text-base text-gray-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className="w-4 h-4 mt-1 flex-shrink-0 text-blue-600 dark:text-blue-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Key Features */}
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-2.5">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {project.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start space-x-2.5 text-sm sm:text-base text-gray-700 dark:text-slate-300"
                    >
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 mt-2 rounded-full bg-gradient-to-r ${project.color} flex-shrink-0`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Authorized Screenshots (only shown when explicitly allowed & non-empty) */}
              {visibleScreenshots.length > 0 && (
                <div>
                  <h4 className="inline-flex items-center space-x-1.5 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-3">
                    <ImageIcon className="w-4 h-4" aria-hidden="true" />
                    <span>Screenshots</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {visibleScreenshots.map((shot) => (
                      <figure
                        key={shot.src}
                        className="rounded-xl overflow-hidden border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800"
                      >
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          className="w-full h-auto object-cover"
                        />
                        {shot.caption && (
                          <figcaption className="px-3 py-2 text-xs text-gray-600 dark:text-slate-400">
                            {shot.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              {/* Dedicated Project Links Section (omitted completely when no valid visible links exist) */}
              {visibleLinks.length > 0 && (
                <div className="pt-4 border-t border-gray-200 dark:border-slate-800">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-slate-400 mb-3">
                    Project Links
                  </h4>
                  <ProjectLinks links={visibleLinks} accentGradient={project.color} />
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectDetailModal;
