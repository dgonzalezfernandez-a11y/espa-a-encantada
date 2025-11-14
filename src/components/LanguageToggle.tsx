import React from 'react';
import { useLanguageStore } from '@/hooks/useLanguageStore';
import { Button } from '@/components/ui/button';
import { AnimatePresence, motion } from 'framer-motion';
export function LanguageToggle() {
  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
  return (
    <Button
      onClick={toggleLanguage}
      variant="ghost"
      className="relative w-16 h-10 rounded-full p-1 flex items-center justify-center overflow-hidden border-2 border-brand-primary"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={language}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="font-bold text-brand-primary"
        >
          {language.toUpperCase()}
        </motion.span>
      </AnimatePresence>
    </Button>
  );
}