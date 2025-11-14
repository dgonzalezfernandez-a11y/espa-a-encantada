import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguageStore } from '@/hooks/useLanguageStore';
import { content } from '@/data/content';
import { LanguageToggle } from '@/components/LanguageToggle';
import { motion } from 'framer-motion';
export function AppHeader() {
  const language = useLanguageStore((state) => state.language);
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="text-3xl font-display text-brand-primary hover:text-brand-secondary transition-colors duration-300">
            {content.header.title[language]}
          </Link>
          <nav className="flex items-center space-x-4">
            <LanguageToggle />
          </nav>
        </div>
      </div>
    </motion.header>
  );
}