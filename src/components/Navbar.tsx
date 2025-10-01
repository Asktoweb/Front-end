import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Activity } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  // Close mobile menu if resizing to md+ screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setIsOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/features' },
    { name: 'Demo', path: '/demo' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <NavLink to="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2"
            >
              <img src="/1.svg" alt="AskToWeb Logo" className="h-14 w-140 object-contain" />
            </motion.div>
          </NavLink>

          {/* Desktop Navigation: only show on lg+ */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `transition-all duration-200 hover:text-[#B6B09F] relative group ` +
                  (isActive
                    ? 'text-[#B6B09F] font-semibold'
                    : 'text-black hover:scale-105')
                }
              >
                {item.name}
                <motion.div
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#B6B09F] group-hover:w-full transition-all duration-300"
                  whileHover={{ width: '100%' }}
                />
              </NavLink>
            ))}
            <a
              href="http://app.asktoweb.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 px-6 py-2 rounded-full font-semibold shadow transition-colors duration-200 bg-black text-white hover:bg-[#B6B09F]"
            >
              Get Started
            </a>
          </div>

          {/* Burger menu: show on md only (not lg+) */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-black hover:text-[#B6B09F] transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation: show for md only, hide for lg+ */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="block lg:hidden bg-white/95 backdrop-blur-sm rounded-lg mt-2 p-4"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block py-2 transition-colors ` +
                  (isActive
                    ? 'text-[#B6B09F] font-semibold'
                    : 'text-black hover:text-[#B6B09F]')
                }
              >
                {item.name}
              </NavLink>
            ))}
            <a
              href="http://app.asktoweb.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-4 px-6 py-3 rounded-full font-semibold text-center shadow transition-colors duration-200 bg-black text-white hover:bg-[#B6B09F]"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </a>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;