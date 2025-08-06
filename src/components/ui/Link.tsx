import React from 'react';
import { motion } from 'framer-motion';

interface LinkProps {
  href: string;
  label: string;
}

export const Link: React.FC<LinkProps> = ({ href, label }) => {
  return (
    <motion.a
      href={href}
      className="relative font-medium text-[#333333] hover:text-[#007BFF] transition-colors duration-300"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {label}
      <motion.span
        className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] transform scale-x-0 origin-left"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.a>
  );
};
