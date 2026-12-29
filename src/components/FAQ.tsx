import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: 'Who is Akshay Gohel?',
      answer:
        'Akshay Gohel is a Full Stack Web Developer and BCA (Honors) student in Mobile Application Development at Gyanmanjari Innovative University (GMIU), based in Bhavnagar, Gujarat, India (graduating 2027). He works on production web applications using React.js, Node.js, MongoDB, Playwright, and Coolify.',
    },
    {
      question: 'What web development services do you offer?',
      answer:
        'I build responsive business websites, React and TypeScript frontends, full-stack Node.js and MongoDB web applications (such as CRMs and dashboards), automated QA test suites using Playwright/Python/JavaScript, and multi-client production deployments on Coolify.',
    },
    {
      question: 'Are you available for freelance projects or full-time roles?',
      answer:
        'Yes. I am open to freelance web development projects for businesses and startups as well as full-time junior developer opportunities (remote or Gujarat-based). Inquiries typically receive a reply within 24 hours.',
    },
    {
      question: 'How long does it take to build a responsive business website?',
      answer:
        'A standard 3–5 page mobile-first business website typically takes 1–2 weeks from content sign-off to launch, including responsive testing across phone and desktop, SEO metadata, social previews, and contact/WhatsApp setup.',
    },
    {
      question: 'Can you help fix bugs, add features, or deploy an existing web app?',
      answer:
        'Yes. I regularly work on live codebases—integrating REST APIs, fixing frontend and backend bugs, writing Postman/Playwright regression tests, and setting up production deployments with custom domains on Coolify.',
    },
    {
      question: 'How can I contact you for a quote or opportunity?',
      answer:
        'You can email me at akshaygohel909@gmail.com, message me on WhatsApp or call +91 9426703597, or use the contact form below. I reply within 24 hours.',
    },
  ];

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-16 py-16 lg:py-20 bg-gray-50 dark:bg-slate-900 border-t border-gray-200/60 dark:border-slate-800/80 relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-6" />
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Quick answers about my experience, services, timelines, and availability
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800/80 rounded-2xl border border-gray-200/80 dark:border-slate-700/80 overflow-hidden shadow-sm"
              >
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left font-semibold text-gray-900 dark:text-white hover:bg-gray-100/70 dark:hover:bg-gray-700/50 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                >
                  <span className="text-base sm:text-lg">{faq.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="flex-shrink-0 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base border-t border-gray-200/60 dark:border-gray-700/60">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
