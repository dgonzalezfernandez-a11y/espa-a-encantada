import React, { useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Utensils, GlassWater, Landmark, Map } from 'lucide-react';
import { useLanguageStore } from '@/hooks/useLanguageStore';
import { content } from '@/data/content';
import { AppHeader } from '@/components/layout/AppHeader';
import { AppFooter } from '@/components/layout/AppFooter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
const icons = {
  eat: <Utensils className="mr-2 h-5 w-5" />,
  drink: <GlassWater className="mr-2 h-5 w-5" />,
  visit: <Landmark className="mr-2 h-5 w-5" />,
  tours: <Map className="mr-2 h-5 w-5" />,
};
export function CityPage() {
  const { cityName } = useParams<{ cityName: string }>();
  const language = useLanguageStore((state) => state.language);
  const city = content.cities.find((c) => c.id === cityName);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  if (!city) {
    return <Navigate to="/404" replace />;
  }
  const tabCategories = Object.keys(city.details) as (keyof typeof city.details)[];
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <AppHeader />
      <main className="flex-grow">
        {/* Hero Section */}
        <section ref={heroRef} className="relative h-96 md:h-[500px] text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <motion.img
            src={city.image}
            alt={city.name[language]}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ y: backgroundY }}
          />
          <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="text-5xl md:text-7xl font-display text-white drop-shadow-lg"
            >
              {city.name[language]}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="mt-4 max-w-2xl text-lg md:text-xl text-white/90 drop-shadow-md"
            >
              {city.description[language]}
            </motion.p>
          </div>
        </section>
        {/* Content Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-30">
          <div className="py-8 md:py-10 lg:py-12">
            <div className="mb-8">
              <Button asChild variant="secondary" className="shadow-lg">
                <Link to="/">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to All Cities
                </Link>
              </Button>
            </div>
            <Tabs defaultValue={tabCategories[0]} className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-white/80 backdrop-blur-sm p-2 h-auto rounded-lg shadow-md">
                {tabCategories.map((category) => (
                  <TabsTrigger key={category} value={category} className="py-3 text-base font-semibold data-[state=active]:bg-brand-primary data-[state=active]:text-white data-[state=active]:shadow-lg rounded-md transition-all duration-300">
                    {icons[category]} {city.details[category].title[language]}
                  </TabsTrigger>
                ))}
              </TabsList>
              {tabCategories.map((category) => (
                <TabsContent key={category} value={category} className="mt-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                  >
                    {city.details[category].items.map((item, index) => (
                      <Card key={index} className="overflow-hidden group border-2 border-transparent hover:border-brand-accent hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className="overflow-hidden aspect-video">
                          <img
                            src={item.image}
                            alt={item.name[language]}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <CardHeader>
                          <CardTitle className="text-2xl font-display text-brand-secondary">
                            {item.name[language]}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground">{item.description[language]}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </main>
      <AppFooter />
    </div>
  );
}