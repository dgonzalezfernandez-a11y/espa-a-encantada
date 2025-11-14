import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { AppHeader } from '@/components/layout/AppHeader';
import { AppFooter } from '@/components/layout/AppFooter';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
export function CityPage() {
  const { cityName } = useParams<{ cityName: string }>();
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8 md:py-10 lg:py-12 text-center">
            <h1 className="text-4xl md:text-6xl font-display text-brand-secondary mb-4">
              Welcome to {cityName?.charAt(0).toUpperCase() + cityName!.slice(1)}
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Details about this beautiful city will be available soon!
            </p>
            <Button asChild>
              <Link to="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <AppFooter />
    </div>
  );
}