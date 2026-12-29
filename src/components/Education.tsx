import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';

const Education: React.FC = () => {
  const educationList = [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      specialization: 'Honors in Mobile Application Development',
      institution: 'Gyanmanjari Innovative University (GMIU)',
      location: 'Bhavnagar, Gujarat',
      duration: '2023 – 2027 (Expected)',
      score: 'CGPA: 7.31 / 10 (through Semester 6)',
      icon: GraduationCap,
      color: 'from-blue-500 to-purple-600',
      badge: 'Currently Pursuing'
    },
    {
      degree: 'Higher Secondary (Commerce)',
      specialization: '12th Grade · Commerce Stream',
      institution: 'Shree P M Secondary and Higher Secondary School',
      location: 'Bhavnagar, Gujarat',
      duration: '2021 – 2022',
      score: null,
      icon: BookOpen,
      color: 'from-purple-500 to-pink-600',
      badge: 'Completed'
    }
  ];

  return (
    <section id="education" className="scroll-mt-16 py-16 lg:py-20 bg-white dark:bg-slate-950 border-t border-gray-200/60 dark:border-slate-800/80 relative overflow-hidden">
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
            ease: 'linear'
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
            ease: 'linear'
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
            Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-6" />
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Academic foundation driving my software engineering journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {educationList.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-gray-50 dark:bg-slate-900 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between border border-gray-200/80 dark:border-slate-800"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className={`p-4 bg-gradient-to-r ${edu.color} rounded-xl`}>
                    <edu.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                    {edu.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {edu.degree}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-semibold mb-4">
                  {edu.specialization}
                </p>
                <p className="text-gray-700 dark:text-gray-300 font-medium mb-6">
                  {edu.institution}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-400 text-sm">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  <span>{edu.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-purple-500 flex-shrink-0" />
                  <span>{edu.location}</span>
                </div>
                {edu.score && (
                  <div className="flex items-center space-x-2 font-semibold text-gray-800 dark:text-gray-200">
                    <Award className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>{edu.score}</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
