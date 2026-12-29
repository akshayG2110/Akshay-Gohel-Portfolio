import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Rocket } from 'lucide-react';
import { Badge, Card, Section, SectionHeading } from './ui';
import { WORKFLOW_HIGHLIGHTS } from '../data/portfolioData';

/**
 * Dedicated Testing & Deployment Workflow section (reuses original blue/purple/gray tokens).
 */
const Workflow: React.FC = () => {
  return (
    <Section id="workflow" surface="muted">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
        <SectionHeading
          eyebrow="Workflow"
          title="Testing & Deployment"
          description="How I verify APIs and user flows before release and ship client deployments on Coolify."
          className="mb-0 sm:mb-0"
        />

        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-control bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 self-start md:self-auto">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <Rocket className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-mono text-xs font-medium text-gray-700 dark:text-gray-300">
            Postman → Playwright → Coolify
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {WORKFLOW_HIGHLIGHTS.map((step, idx) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Card as="article" interactive className="h-full p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                  0{idx + 1} · {step.tool}
                </span>
                {step.status ? (
                  <Badge variant="warning">{step.status}</Badge>
                ) : (
                  <CheckCircle2
                    className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>

              <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white mb-2">
                {step.role}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Workflow;
