import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Server, FlaskConical, Wrench, Users } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Languages',
      icon: Code2,
      skills: [
        'JavaScript',
        'TypeScript',
        'Python',
        'HTML',
        'CSS'
      ],
      color: 'from-blue-600 to-indigo-600'
    },
    {
      title: 'Frontend',
      icon: Globe,
      skills: [
        'React',
        'Tailwind CSS',
        'Bootstrap',
        'Responsive Web Design'
      ],
      color: 'from-indigo-600 to-purple-600'
    },
    {
      title: 'Backend & Database',
      icon: Server,
      skills: [
        'Node.js',
        'REST APIs',
        'MongoDB'
      ],
      color: 'from-violet-600 to-purple-600'
    },
    {
      title: 'Testing & QA',
      icon: FlaskConical,
      skills: [
        'Playwright (in progress)',
        'Python Test Scripts',
        'JavaScript Test Scripts',
        'Postman',
        'Functional Testing'
      ],
      color: 'from-blue-600 to-purple-600'
    },
    {
      title: 'Tools & Workflow',
      icon: Wrench,
      skills: [
        'Coolify',
        'Git',
        'GitHub',
        'Visual Studio Code',
        'JSON',
        'Markdown',
        'AI-assisted Development & Testing'
      ],
      color: 'from-indigo-600 to-blue-600'
    },
    {
      title: 'Professional',
      icon: Users,
      skills: [
        'Client Communication',
        'Requirement Gathering',
        'Team Coordination'
      ],
      color: 'from-blue-700 to-indigo-700'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="skills" className="scroll-mt-16 py-16 lg:py-20 bg-gray-50 dark:bg-slate-900 border-t border-gray-200/60 dark:border-slate-800/80 relative overflow-hidden">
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
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-6" />
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Full-stack development, automated testing, deployment, and collaboration skills from real-world projects
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="bg-white dark:bg-slate-800/80 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-lg border border-gray-200/80 dark:border-slate-700/80 transition-all duration-300"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className={`p-3.5 bg-gradient-to-r ${category.color} rounded-xl`}>
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.3, 
                      delay: categoryIndex * 0.05 + skillIndex * 0.025,
                    }}
                    whileHover={{ y: -2 }}
                    viewport={{ once: true }}
                    className="px-3 py-1.5 bg-gray-100 dark:bg-slate-900 text-gray-800 dark:text-slate-200 border border-gray-200/80 dark:border-slate-700 hover:border-blue-500/60 dark:hover:border-blue-400/60 font-medium rounded-lg text-sm transition-colors duration-200"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Core Strengths Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-blue-700 to-purple-700 rounded-2xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Core Strengths</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
            {[
              'REST API Integration',
              'Automated Testing',
              'Coolify Deployment',
              'Client Communication',
              'Team Coordination'
            ].map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ scale: 1.06 }}
                viewport={{ once: true }}
                className="bg-white/15 border border-white/20 rounded-xl p-4 backdrop-blur-sm hover:bg-white/25 transition-all duration-300"
              >
                <p className="font-semibold">{skill}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;