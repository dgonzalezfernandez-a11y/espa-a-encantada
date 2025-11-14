import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { AppHeader } from '@/components/layout/AppHeader';
import { AppFooter } from '@/components/layout/AppFooter';
import { Button } from '@/components/ui/button';
import { useLanguageStore } from '@/hooks/useLanguageStore';
const messages = {
  en: {
    title: "404 - Page Not Found",
    description: "Oops! The page you're looking for seems to have taken a siesta. Let's get you back on track.",
    button: "Return to Homepage",
  },
  es: {
    title: "404 - Página No Encontrada",
    description: "¡Uy! Parece que la página que buscas se ha echado una siesta. Volvamos al buen camino.",
    button: "Volver a la Página Principal",
  },
};
export function NotFoundPage() {
  const language = useLanguageStore((state) => state.language);
  const t = messages[language];
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <AppHeader />
      <main className="flex-grow flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-16 md:py-24 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: [0, 0.71, 0.2, 1.01]
              }}
            >
              <h1 className="text-6xl md:text-8xl font-display text-brand-primary mb-4">
                {t.title}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-md mx-auto mb-8">
                {t.description}
              </p>
              <Button asChild size="lg" className="bg-brand-secondary hover:bg-blue-950 text-white font-bold text-lg px-8 py-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                <Link to="/">
                  <Home className="mr-2 h-5 w-5" />
                  {t.button}
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </main>
      <AppFooter />
    </div>
  );
}