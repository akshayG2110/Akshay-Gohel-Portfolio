import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, Briefcase, CheckCircle } from 'lucide-react';

interface ExperienceItem {
  company: string;
  role: string;
  subtitle?: string;
  duration: string;
  badge: string;
  color: string;
  highlights: string[];
  tags: string[];
}

const Experience: React.FC = () => {
  const professionalExperience: ExperienceItem[] = [
    {
      company: 'The Insomniacs',
      role: 'Web Developer',
      subtitle: 'Semester 7 Industry Internship',
      duration: 'July 2026 – Present',
      badge: 'Current',
      color: 'from-blue-600 to-purple-600',
      highlights: [
        'Develop and maintain frontend and backend features using React.js, Node.js, and MongoDB for a real estate CRM.',
        'Integrate REST APIs, fix bugs, troubleshoot technical issues, and improve overall application performance.',
        'Write Python and JavaScript test scripts and develop Playwright automation tests for key user workflows.',
        'Perform API testing using Postman, functional testing, and regression testing before production releases.',
        'Deploy and maintain applications using Coolify, managing dedicated domains and separate client URLs on shared servers.',
        'Gather client requirements, convert them into technical tasks, coordinate team activities, and track development progress.'
      ],
      tags: ['React.js', 'Node.js', 'MongoDB', 'REST APIs', 'Playwright', 'Python', 'Postman', 'Coolify']
    }
  ];

  const internshipExperience: ExperienceItem[] = [
    {
      company: 'Midnight Digital Pvt. Ltd.',
      role: 'Front-End Web Developer Intern',
      duration: 'May – June 2025',
      badge: 'Internship',
      color: 'from-emerald-500 to-teal-600',
      highlights: [
        'Built responsive pages with React, Bootstrap, and Tailwind CSS.',
        'Used Git and GitHub for version control and tested APIs in Postman.',
        'Began learning Python.'
      ],
      tags: ['React', 'Bootstrap', 'Tailwind CSS', 'Git', 'GitHub', 'Postman', 'Python']
    },
    {
      company: 'Midnight Digital Pvt. Ltd.',
      role: 'Front-End Web Developer Intern',
      duration: 'June 2024',
      badge: 'Internship',
      color: 'from-purple-500 to-pink-600',
      highlights: [
        'Designed and built responsive websites for mobile and desktop, including layouts and user interface.'
      ],
      tags: ['HTML', 'CSS', 'Responsive Design', 'UI Layout']
    }
  ];

  const skillsGained = [
    'React.js, Node.js & MongoDB',
    'REST API Integration',
    'Playwright Test Automation',
    'Postman & Regression Testing',
    'Coolify Multi-Client Deployment',
    'Client Requirement Gathering',
    'Team Coordination',
    'Git & GitHub Version Control'
  ];

  const renderCard = (item: ExperienceItem, index: number) => (
    <motion.div
      key={`${item.company}-${item.duration}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-slate-900 rounded-2xl p-6 md:p-7 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200/80 dark:border-slate-800"
    >
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className={`p-3.5 bg-gradient-to-r ${item.color} rounded-xl flex-shrink-0 w-fit`}>
            <Building2 className="w-7 h-7 text-white" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h4 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              {item.company}
            </h4>
            <p className="text-lg md:text-xl text-blue-600 dark:text-blue-400 font-semibold mt-1">
              {item.role}
              {item.subtitle && (
                <span className="text-gray-600 dark:text-gray-300 font-medium">
                  {' '}· {item.subtitle}
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center space-x-2 px-4 py-1.5 bg-white dark:bg-gray-800 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm">
            <Calendar className="w-4 h-4 text-blue-500" />
            <span>{item.duration}</span>
          </span>
          <span className={`px-3.5 py-1.5 bg-gradient-to-r ${item.color} text-white rounded-full text-xs font-semibold shadow-sm`}>
            {item.badge}
          </span>
        </div>
      </div>

      <ul className="space-y-3 mb-6">
        {item.highlights.map((point, pointIdx) => (
          <li
            key={pointIdx}
            className="flex items-start space-x-3 text-gray-700 dark:text-gray-200 leading-relaxed"
          >
            <CheckCircle className="w-5 h-5 text-blue-500 dark:text-blue-400 mt-0.5 flex-shrink-0" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 bg-white/90 dark:bg-gray-800/90 text-gray-700 dark:text-gray-300 rounded-full text-xs md:text-sm font-medium shadow-sm"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section id="experience" className="scroll-mt-16 py-16 lg:py-20 bg-gray-50 dark:bg-slate-900/95 border-t border-gray-200/60 dark:border-slate-800/80 relative overflow-hidden">
      {/* Animated Background Glow Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="hidden dark:block absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="hidden dark:block absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-6" />
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Industry experience building, testing, and deploying production web applications
          </p>
        </motion.div>

        {/* Professional Experience */}
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Briefcase className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Professional Experience
            </h3>
          </div>
          <div className="space-y-8">
            {professionalExperience.map((item, idx) => renderCard(item, idx))}
          </div>
        </div>

        {/* Internship Experience */}
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-6">
            <Building2 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Internship Experience
            </h3>
          </div>
          <div className="space-y-8">
            {internshipExperience.map((item, idx) => renderCard(item, idx))}
          </div>
        </div>

        {/* Skills Gained */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            Key Experience Areas
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skillsGained.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center"
              >
                <CheckCircle className="w-6 h-6 mx-auto mb-2" />
                <p className="text-sm font-medium">{skill}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Ready for New Opportunities
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
              Open to Full Stack Web Developer roles and collaborations where I can ship reliable software
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center px-8 py-3 min-h-[44px] bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Let's Connect
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;