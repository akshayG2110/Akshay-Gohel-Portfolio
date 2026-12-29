import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <div className="font-mono text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Akshay Gohel
            </div>
            <p className="text-gray-400 leading-relaxed">
              Full Stack Web Developer building real-world web applications with React.js,
              Node.js, MongoDB, automated testing, and Coolify deployments.
            </p>
          </motion.div>

          {/* Quick Links (semantic anchors with comfortable tap target) */}
          <motion.nav
            aria-label="Footer navigation"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="font-mono text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 max-w-xs mx-auto">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center justify-center py-2 px-2 min-h-[36px] text-gray-400 hover:text-blue-400 transition-colors duration-200 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center md:text-right"
          >
            <h3 className="font-mono text-lg font-semibold mb-4">Get In Touch</h3>
            <div className="space-y-2 text-gray-400">
              <p>Bhavnagar, Gujarat, India</p>
              <a
                href="mailto:akshaygohel909@gmail.com"
                className="block break-all hover:text-blue-400 transition-colors duration-200 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                akshaygohel909@gmail.com
              </a>
              <a
                href="tel:+919426703597"
                className="block hover:text-blue-400 transition-colors duration-200 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                +91 9426703597
              </a>
            </div>
          </motion.div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center text-center gap-2 md:flex-row md:justify-between md:text-left">
            <p className="text-sm text-gray-400">
              © {currentYear} Akshay Gohel. All rights reserved.
            </p>
            <p className="text-sm text-gray-400">
              Built with React, TypeScript &amp; Tailwind CSS
            </p>
          </div>
        </div>

        {/* Scroll to Top */}
        <div className="text-center mt-8">
          <motion.button
            type="button"
            aria-label="Scroll to top"
            title="Scroll to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white hover:shadow-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
          >
            <ArrowUp className="w-5 h-5" aria-hidden="true" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
