import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Code2, Server, ShieldCheck, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Layout,
      title: 'Responsive Business Websites',
      description:
        'Fast, mobile-first websites and landing pages designed to convert visitors into inquiries on phone, tablet, and desktop.',
      deliverables: [
        'Mobile-first Tailwind CSS layout',
        'SEO metadata & social preview setup',
        'Contact form & WhatsApp integration',
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Code2,
      title: 'React & TypeScript Frontends',
      description:
        'Clean, maintainable user interfaces built with React, TypeScript, Tailwind CSS, and smooth, accessible animations.',
      deliverables: [
        'Reusable component architecture',
        'Dark/light mode & accessible UX',
        'REST API integration & state handling',
      ],
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: Server,
      title: 'Full-Stack Web Applications',
      description:
        'End-to-end CRM, dashboard, and portal development powered by Node.js, MongoDB, and structured REST APIs.',
      deliverables: [
        'CRUD workflows & admin dashboards',
        'Database modeling & API design',
        'Bug fixing & feature enhancements',
      ],
      color: 'from-purple-500 to-indigo-600',
    },
    {
      icon: ShieldCheck,
      title: 'Testing, QA & Coolify Deployment',
      description:
        'Automated end-to-end testing and reliable multi-client production deployments with dedicated domains.',
      deliverables: [
        'Playwright, Python & JS test scripts',
        'Postman API & regression testing',
        'Coolify multi-domain deployment',
      ],
      color: 'from-orange-500 to-amber-600',
    },
  ];

  return (
    <section
      id="services"
      className="scroll-mt-16 py-16 lg:py-20 bg-white dark:bg-slate-950 border-t border-gray-200/60 dark:border-slate-800/80 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-6" />
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Practical web development, testing, and deployment services for businesses in Bhavnagar, Gujarat, and remote teams across India
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-gray-50 dark:bg-slate-900 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200/80 dark:border-slate-800 flex flex-col justify-between"
            >
              <div>
                <div className={`inline-flex p-3.5 bg-gradient-to-r ${service.color} rounded-xl mb-5`}>
                  <service.icon className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center space-x-2.5 text-sm sm:text-base text-gray-700 dark:text-gray-300"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color} flex-shrink-0`} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center space-x-2 py-2 min-h-[40px] text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-200 w-fit rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span>Discuss a project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
