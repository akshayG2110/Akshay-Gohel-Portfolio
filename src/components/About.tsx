import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, Lightbulb, Target } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: 'Academic Background',
      description: 'BCA Student (Semester 7), Honors in Mobile Application Development · CGPA 7.31 / 10 (through Sem 6)'
    },
    {
      icon: Code,
      title: 'Full-Stack Engineering',
      description: 'Hands-on with React.js, Node.js, MongoDB, REST APIs, and automated testing'
    },
    {
      icon: Lightbulb,
      title: 'Deployment & QA',
      description: 'Deploying apps on Coolify with Playwright automation, Python/JS scripts, and Postman'
    },
    {
      icon: Target,
      title: 'Client & Team Focus',
      description: 'Translating client requirements into technical tasks and coordinating team delivery'
    }
  ];

  return (
    <section id="about" className="scroll-mt-16 py-16 lg:py-20 bg-gray-50 dark:bg-slate-900 border-t border-gray-200/60 dark:border-slate-800/80 relative overflow-hidden">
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
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-200/80 dark:border-slate-700/80">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                My Journey
              </h3>
              <div className="space-y-4 text-gray-700 dark:text-slate-300 leading-relaxed">
                <p>
                  Hello! I&apos;m <span className="font-semibold text-blue-600 dark:text-blue-400">Akshay Gohel</span>,{' '}
                  a Full Stack Web Developer based in Bhavnagar, Gujarat, currently pursuing a{' '}
                  <span className="font-semibold text-gray-900 dark:text-white">Bachelor of Computer Applications (BCA), Honors in Mobile Application Development</span> at{' '}
                  <span className="font-semibold text-gray-900 dark:text-white">Gyanmanjari Innovative University (GMIU)</span> (graduating 2027, CGPA 7.31/10 through Semester 6).
                </p>
                <p>
                  I&apos;m currently gaining live industry experience as a Web Developer (Semester 7 Industry Internship) at{' '}
                  <span className="font-semibold text-blue-600 dark:text-blue-400">The Insomniacs</span>,{' '}
                  building and maintaining a <span className="font-semibold text-gray-900 dark:text-white">real estate CRM</span> powered by{' '}
                  <span className="font-semibold text-gray-900 dark:text-white">React.js, Node.js, and MongoDB</span>.{' '}
                  My day-to-day work covers REST API integration, bug fixing, and performance optimization.
                </p>
                <p>
                  Beyond development, I write <span className="font-semibold text-gray-900 dark:text-white">Python and JavaScript test scripts</span>,{' '}
                  build <span className="font-semibold text-gray-900 dark:text-white">Playwright automation tests</span>,{' '}
                  perform API and regression testing with <span className="font-semibold text-gray-900 dark:text-white">Postman</span>,{' '}
                  and manage production deployments on <span className="font-semibold text-gray-900 dark:text-white">Coolify</span>.{' '}
                  I also enjoy turning client requirements into clear technical tasks and coordinating closely with the team.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white dark:bg-slate-800/80 rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-200/80 dark:border-slate-700/80 transition-all duration-300"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                    <highlight.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {highlight.title}
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* How I Work Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-blue-700 to-purple-700 rounded-2xl p-6 sm:p-8 text-white shadow-md"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-blue-100 text-center mb-5">
            How I Work
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            {[
              { label: 'Mobile-First UI', detail: 'Responsive on every screen' },
              { label: 'Clean Code', detail: 'Maintainable React & Node' },
              { label: 'Automated QA', detail: 'Playwright & Postman tested' },
              { label: 'Reliable Delivery', detail: 'Coolify deploys & clear updates' },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white/10 border border-white/20 rounded-xl p-4 backdrop-blur-sm"
              >
                <p className="font-semibold text-white">{item.label}</p>
                <p className="text-xs sm:text-sm text-blue-100 mt-1">{item.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;