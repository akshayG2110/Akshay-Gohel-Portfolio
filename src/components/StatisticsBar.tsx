import React from 'react';
import { motion } from 'framer-motion';

const StatisticsBar: React.FC = () => {
  const stats = [
    { value: '3', label: 'Roles & Internships', color: 'from-blue-600 to-indigo-600', accentBg: 'bg-blue-600' },
    { value: '5+', label: 'Projects Built', color: 'from-indigo-600 to-purple-600', accentBg: 'bg-indigo-600' },
    { value: '7.31', label: 'CGPA (Sem 6)', color: 'from-violet-600 to-purple-600', accentBg: 'bg-purple-600' },
    { value: '2027', label: 'Expected Graduate', color: 'from-emerald-600 to-teal-600', accentBg: 'bg-emerald-600' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="mt-10 w-full"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="group bg-white dark:bg-slate-900 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden border border-gray-200/80 dark:border-slate-800"
          >
            <div className={`h-1 ${stat.accentBg}`} />
            <div className="p-4 sm:p-5 text-center">
              <p
                className={`font-mono text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1.5 tabular-nums`}
              >
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-slate-400">
                {stat.label}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default StatisticsBar;
