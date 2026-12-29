import React from 'react';
import {
  Github,
  ExternalLink,
  Globe,
  Building2,
  BookOpen,
  FileCode2,
  Smartphone,
  PlayCircle,
  Link2,
} from 'lucide-react';
import type { ProjectLinkKind, ResolvedProjectLink } from '../utils/projectLinks';

const LINK_ICON_MAP: Record<ProjectLinkKind, React.ComponentType<{ className?: string }>> = {
  github: Github,
  liveDemo: ExternalLink,
  website: Globe,
  companyWebsite: Building2,
  clientWebsite: Globe,
  documentation: BookOpen,
  apiDocumentation: FileCode2,
  appStore: Smartphone,
  playStore: Smartphone,
  videoDemo: PlayCircle,
  other: Link2,
};

interface ProjectLinksProps {
  links: ResolvedProjectLink[];
  accentGradient: string;
  compact?: boolean;
  iconOnly?: boolean;
}

const ProjectLinks: React.FC<ProjectLinksProps> = ({
  links,
  accentGradient,
  compact = false,
  iconOnly = false,
}) => {
  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {links.map((link) => {
        const Icon = LINK_ICON_MAP[link.kind] ?? ExternalLink;

        if (iconOnly) {
          const iconVariant =
            link.kind === 'github'
              ? 'bg-gray-900 dark:bg-slate-800 text-white border border-transparent dark:border-slate-700 hover:bg-gray-800 dark:hover:bg-slate-700'
              : link.primary
                ? `bg-gradient-to-r ${accentGradient} text-white hover:shadow-md`
                : 'bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-slate-200 border border-gray-200/80 dark:border-slate-700 hover:bg-gray-200 dark:hover:bg-slate-700';

          return (
            <a
              key={`${link.kind}-${link.label}-${link.url}`}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              title={link.label}
              className={`inline-flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${iconVariant}`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
            </a>
          );
        }

        const baseClasses = compact
          ? 'inline-flex items-center space-x-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'
          : 'inline-flex items-center space-x-2 px-4 py-2.5 min-h-[42px] rounded-xl text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';

        const variantClasses = link.primary
          ? `bg-gradient-to-r ${accentGradient} text-white hover:shadow-md`
          : link.kind === 'github'
            ? 'bg-gray-900 dark:bg-slate-800 text-white border border-transparent dark:border-slate-700 hover:bg-gray-800 dark:hover:bg-slate-700'
            : 'bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-slate-200 border border-gray-200/80 dark:border-slate-700 hover:bg-gray-200 dark:hover:bg-slate-700';

        return (
          <a
            key={`${link.kind}-${link.label}-${link.url}`}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${baseClasses} ${variantClasses}`}
          >
            <Icon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            <span>{link.label}</span>
          </a>
        );
      })}
    </div>
  );
};

export default ProjectLinks;
