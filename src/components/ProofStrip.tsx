import React from 'react';
import { motion } from 'framer-motion';
import { EXPERIENCES, EDUCATION, PROJECTS } from '../data/portfolioData';
import { Card } from './ui';

/**
 * Compact proof strip computed directly from portfolioData.ts.
 * Replaces the old StatisticsBar with strictly factual items.
 */
const ProofStrip: React.FC = () => {
  const bcaEntry = EDUCATION.find((e) => e.id === 'bca-gmiu') ?? EDUCATION[0];
  const gradYears = bcaEntry?.period.match(/20\d{2}/g);
  const gradYear = gradYears ? gradYears[gradYears.length - 1] : '';

  const proofItems = [
    {
      value: String(EXPERIENCES.length),
      label: EXPERIENCES.length === 1 ? 'Role / Internship' : 'Roles & Internships',
    },
    {
      value: String(PROJECTS.length),
      label: 'Projects Listed',
    },
    {
      value: 'React · Node · Mongo',
      label: 'Core Stack',
      compact: true,
    },
    {
      value: gradYear ? `BCA ${gradYear}` : 'BCA',
      label: 'Expected Graduation',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.22 }}
      aria-label="Key facts summary"
    >
      <Card className="overflow-hidden">
        <dl className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-gray-200 dark:divide-gray-700">
          {proofItems.map((item) => (
            <div
              key={item.label}
              className="min-w-0 px-4 py-4 sm:px-6 sm:py-5 text-center sm:text-left"
            >
              <dt className="font-mono text-[11px] uppercase tracking-wider text-gray-600 dark:text-gray-400">
                {item.label}
              </dt>
              <dd
                className={`mt-1 font-display font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent break-words ${
                  item.compact
                    ? 'text-base sm:text-lg lg:text-xl leading-snug'
                    : 'text-2xl sm:text-3xl leading-tight'
                }`}
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </Card>
    </motion.div>
  );
};

export default ProofStrip;
