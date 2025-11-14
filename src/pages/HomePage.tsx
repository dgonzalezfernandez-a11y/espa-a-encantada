import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, Variants, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguageStore } from '@/hooks/useLanguageStore';
import { content } from '@/data/content';
import { AppHeader } from '@/components/layout/AppHeader';
import { AppFooter } from '@/components/layout/AppFooter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};
const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};
export function HomePage() {
  const language = useLanguageStore((state) => state.language);
  const heroRef = useRef<HTMLElement>(null);
  const citiesRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const handleCtaClick = () => {
    citiesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-grow">
        {/* Hero Section */}
        <section ref={heroRef} className="relative h-[60vh] md:h-[80vh] overflow-hidden bg-brand-secondary text-white">
          <motion.div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=2070&auto=format&fit=crop)`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              y: backgroundY,
            }}
          />
          <div className="absolute inset-0 bg-black/50 z-10" />
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')] z-10"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20 flex flex-col items-center justify-center h-full">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="text-5xl md:text-7xl font-display text-brand-accent mb-4 drop-shadow-lg"
            >
              {content.home.hero.title[language]}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-white/90 drop-shadow-md"
            >
              {content.home.hero.subtitle[language]}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4, ease: 'backOut' }}
              className="mt-10"
            >
              <Button
                size="lg"
                onClick={handleCtaClick}
                className="bg-brand-primary hover:bg-orange-600 text-white font-bold text-lg px-8 py-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                {content.home.hero.cta[language]}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </section>
        {/* Cities Grid Section */}
        <section ref={citiesRef} className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-display text-center text-brand-secondary mb-12"
            >
              {content.home.cities_section.title[language]}
            </motion.h2>
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {content.cities.map((city) => (
                <motion.div key={city.id} variants={itemVariants}>
                  <Link to={`/city/${city.id}`}>
                    <Card className="overflow-hidden h-full flex flex-col group border-2 border-transparent hover:border-brand-primary hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                      <div className="overflow-hidden">
                        <img
                          src={city.image}
                          alt={city.name[language]}
                          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <CardHeader>
                        <CardTitle className="text-2xl font-display text-brand-secondary group-hover:text-brand-primary transition-colors duration-300">
                          {city.name[language]}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <p className="text-muted-foreground">{city.description[language]}</p>
                      </CardContent>
                      <CardFooter>
                        <span className="font-semibold text-brand-primary flex items-center">
                          Explore <ArrowRight className="ml-2 h-4 w-4" />
                        </span>
                      </CardFooter>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
      <AppFooter />
    </div>
  );
}