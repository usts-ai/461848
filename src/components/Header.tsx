import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from '../components/ui/Link';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 lg:px-8 py-4 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className="text-2xl font-bold bg-gradient-to-r from-[#40E0D0] to-[#007BFF] bg-clip-text text-transparent"
          >
            MindWell
          </motion.div>
        </motion.div>
        
        <nav className="hidden md:flex space-x-8">
          {['Accueil', 'Fonctionnalités', 'Méditations', 'Témoignages', 'Contact'].map((item, index) => (
            <Link key={index} href="#" label={item} />
          ))}
        </nav>
        
        <div className="md:hidden">
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-lg text-[#007BFF]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </motion.button>
        </div>
        
        <motion.div 
          className="hidden md:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-6 py-2 rounded-full font-medium shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            Commencer
          </motion.button>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
