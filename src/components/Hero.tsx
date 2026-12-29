import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import logo from './Akshay-img.jpeg';
import StatisticsBar from './StatisticsBar';

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="scroll-mt-16 min-h-[calc(100vh-0px)] flex items-center justify-center relative overflow-hidden pt-20 pb-10 bg-white dark:bg-slate-950"
    >
      {/* Background Gradient (solid dark base prevents white seam bleed) */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50/70 dark:from-slate-950 dark:via-slate-950 dark:to-indigo-950/60" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200/30 dark:bg-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-200/30 dark:bg-purple-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mt-8 md:mt-12">
            {/* Profile Image */}
            <motion.div
              initial={{ scale: 0.96, opacity: 1 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="w-36 h-36 sm:w-40 sm:h-40 relative flex-shrink-0"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-600/30 blur-lg"
              />
              <div className="relative w-full h-full rounded-full bg-gradient-to-br from-blue-600 to-purple-600 p-1 shadow-xl">
                <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 p-0.5 overflow-hidden">
                  <img
                    className="w-full h-full rounded-full object-cover"
                    src={logo}
                    alt="Portrait of Akshay Gohel, Full Stack Web Developer in Bhavnagar, Gujarat"
                    width={160}
                    height={160}
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                  />
                </div>
              </div>
            </motion.div>

            {/* Name & Title */}
            <div className="text-center md:text-left">
              <motion.h1
                initial={{ opacity: 1, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white"
              >
                Akshay Gohel
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.1, ease: 'easeOut' }}
                className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 mt-3"
              >
                <p className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-semibold">
                  Full Stack Web Developer · React.js, Node.js &amp; MongoDB
                </p>

                <p className="mt-2 text-base sm:text-lg">
                  BCA (Hons) Mobile Application Development · Bhavnagar, India · Class of 2027
                </p>
              </motion.div>
            </div>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15, ease: 'easeOut' }}
            className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Building production web applications on a live real estate CRM at The Insomniacs — covering full-stack features, REST API integration, Playwright automation, and Coolify deployments. Available for freelance projects and developer roles.
          </motion.p>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2, ease: 'easeOut' }}
            className="flex justify-center space-x-4 mt-4"
          >
            {[
              { icon: Github, href: 'https://github.com/akshayG2110', label: 'Akshay Gohel on GitHub', external: true },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/akshay-gohel-234744285', label: 'Akshay Gohel on LinkedIn', external: true },
              { icon: Mail, href: 'mailto:akshaygohel909@gmail.com', label: 'Email Akshay Gohel', external: false },
            ].map(({ icon: Icon, href, label, external }) => (
              <motion.a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                aria-label={label}
                title={label}
                whileHover={{ scale: 1.08, y: -3 }}
                whileTap={{ scale: 0.94 }}
                className="inline-flex items-center justify-center min-w-[48px] min-h-[48px] p-3 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-xl transition-all duration-200 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
              </motion.a>
            ))}
          </motion.div>

          {/* CTA Buttons (clear visual hierarchy: primary, secondary, subtle outline) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.22, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 flex-wrap"
          >
            <motion.a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto px-8 py-3 min-h-[44px] inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900"
            >
              View Projects
            </motion.a>

            <motion.a
              href="/Akshay_Gohel_Resume.pdf"
              download="Akshay_Gohel_Resume.pdf"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto px-8 py-3 min-h-[44px] inline-flex items-center justify-center bg-white dark:bg-gray-800 border-2 border-blue-600 text-blue-600 dark:text-blue-400 font-semibold rounded-full hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Download Resume
            </motion.a>

            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto px-6 py-3 min-h-[44px] inline-flex items-center justify-center text-gray-700 dark:text-gray-300 font-semibold rounded-full hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800/80 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Start a Project
            </motion.a>
          </motion.div>

          {/* Quick Stats Section */}
          <StatisticsBar />
        </div>
      </div>
    </section>
  );
};

export default Hero;
