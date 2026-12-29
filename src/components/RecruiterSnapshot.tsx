import React from 'react';
import { motion } from 'framer-motion';
import { Download, Linkedin, Mail, MapPin, Briefcase, Layers, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ButtonLink, Card } from './ui';

/**
 * High-signal summary card for recruiters and hiring managers.
 * Stacked on mobile, crisp horizontal layout on desktop.
 */
const RecruiterSnapshot: React.FC = () => {
  const details = [
    {
      icon: Briefcase,
      label: 'Role',
      value: PROFILE.headline,
    },
    {
      icon: Layers,
      label: 'Core Stack',
      value: 'React.js · Node.js · MongoDB',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: PROFILE.location,
    },
    {
      icon: CheckCircle2,
      label: 'Availability',
      value: PROFILE.availabilityBadge,
      highlight: true,
    },
  ];

  return (
    <motion.aside
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.28 }}
      aria-label="Recruiter snapshot"
    >
      <Card className="p-5 sm:p-6 bg-white/95 dark:bg-gray-800/95">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="min-w-0 flex-1 space-y-4">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"
              />
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
                Recruiter Snapshot
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {details.map(({ icon: Icon, label, value, highlight }) => (
                <div key={label} className="min-w-0 flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 inline-flex items-center justify-center w-7 h-7 rounded-lg flex-shrink-0 ${
                      highlight
                        ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                        : 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-gray-600 dark:text-gray-400">
                      {label}
                    </dt>
                    <dd className="text-sm font-semibold text-gray-900 dark:text-white leading-snug break-words">
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* One-click quick actions */}
          <div className="flex flex-wrap lg:flex-nowrap items-center gap-2.5 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-gray-200 dark:border-gray-700 lg:pl-6 flex-shrink-0">
            <ButtonLink
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeDownloadName}
              variant="primary"
              size="sm"
              className="flex-1 sm:flex-none"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </ButtonLink>

            <ButtonLink
              href={`mailto:${PROFILE.email}`}
              variant="secondary"
              size="sm"
              aria-label={`Email ${PROFILE.email}`}
              className="flex-1 sm:flex-none"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Email</span>
            </ButtonLink>

            {PROFILE.linkedinUrl && (
              <ButtonLink
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="sm"
                aria-label="Open LinkedIn profile"
                className="flex-1 sm:flex-none border border-gray-200 dark:border-gray-700"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </ButtonLink>
            )}
          </div>
        </div>
      </Card>
    </motion.aside>
  );
};

export default RecruiterSnapshot;
