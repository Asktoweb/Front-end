

import NewsletterForm from './NewsletterForm';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Globe, Youtube } from 'lucide-react';


const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'How It Works', path: '/how-it-works' },
  { name: 'Pricing Plans', path: '/pricing' },
];

const legalLinks = [
  { name: 'Contact', path: '/contact' },
  { name: 'Privacy Policy', path: '/privacy' },
  { name: 'Terms & Conditions', path: '/terms' },
];


const Footer = () => {
  return (
    <footer className="bg-[#EAE4D5] text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          {/* 1. Logo, Description, Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex flex-col space-y-4"
          >
            <div className="flex items-center space-x-2">
            <Link to="/">
              <img src="/1.svg" alt="AskToWeb Logo" className="h-14 w-140 object-contain" />
            </Link>
            </div>
            <p className="text-sm text-gray-600 max-w-xs">
              AI-powered UX health monitoring for enterprise businesses.
            </p>
            <div className="flex space-x-3 mt-2">
              <a href="https://www.facebook.com/Asktoweb/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Facebook className="h-5 w-5 text-[#B6B09F] hover:text-black transition-colors" />
              </a>
              <a href="https://x.com/AsktowebS" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter className="h-5 w-5 text-[#B6B09F] hover:text-black transition-colors" />
              </a>
              <a href="https://www.linkedin.com/company/asktoweb-solutions" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5 text-[#B6B09F] hover:text-black transition-colors" />
              </a>
              <a href="https://www.youtube.com/@AskToWebSolutions" target="_blank" rel="noopener noreferrer" aria-label="Youtube">
                <Youtube className="h-5 w-5 text-[#B6B09F] hover:text-black transition-colors" />
              </a>
              <a href="https://www.pinterest.com/AskToWebSolutions/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest">
                <img
                  src="/p1.svg"
                  alt="Pinterest"
                  className="h-5 w-5 opacity-70 hover:opacity-100 transition-opacity duration-100"
                  style={{ filter: 'invert(62%) sepia(0%) saturate(0%) hue-rotate(180deg) brightness(90%) contrast(90%)', display: 'block' }}
                />
              </a>
            </div>
          </motion.div>

          {/* 2. Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <motion.div key={link.name} whileHover={{ x: 5 }}>
                  <Link
                    to={link.path}
                    className="block text-gray-600 hover:text-[#B6B09F] transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* 3. Legal Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <h3 className="font-semibold text-lg mb-4">Legal</h3>
            <div className="space-y-2">
              {legalLinks.map((link) => (
                <motion.div key={link.name} whileHover={{ x: 5 }}>
                  <Link
                    to={link.path}
                    className="block text-gray-600 hover:text-[#B6B09F] transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* 4. Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-semibold text-lg mb-4">Stay Updated</h3>
            <NewsletterForm />
          </motion.div>
        </div>

        {/* Bottom Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 pt-8 border-t border-[#B6B09F]/20 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0"
        >
          <p className="text-sm text-gray-600">
            © 2025 AskToWeb. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};
export default Footer;