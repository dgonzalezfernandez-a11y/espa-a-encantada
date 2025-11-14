import React from 'react';
import { useLanguageStore } from '@/hooks/useLanguageStore';
import { content } from '@/data/content';
import { Github, Twitter } from 'lucide-react';
export function AppFooter() {
  const language = useLanguageStore((state) => state.language);
  return (
    <footer className="bg-brand-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <p className="text-sm text-center md:text-left">
            {content.footer.credits[language]}
          </p>
          <div className="flex items-center space-x-4">
            <a href="https://twitter.com/cloudflare" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors duration-300">
              <Twitter size={20} />
            </a>
            <a href="https://github.com/cloudflare" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors duration-300">
              <Github size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}