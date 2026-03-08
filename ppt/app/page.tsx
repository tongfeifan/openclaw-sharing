'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Slide from '@/components/Slide';
import SlideNavigator from '@/components/SlideNavigator';
import ProgressBar from '@/components/ProgressBar';
import { slides } from '@/data/slides';
import TitleSlide from '@/components/slides/TitleSlide';
import ContentSlide from '@/components/slides/ContentSlide';
import ComparisonSlide from '@/components/slides/ComparisonSlide';
import TableSlide from '@/components/slides/TableSlide';
import CardsSlide from '@/components/slides/CardsSlide';
import ListSlide from '@/components/slides/ListSlide';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide((prev) => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide((prev) => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const currentSlideData = slides[currentSlide];

  const renderSlideContent = () => {
    switch (currentSlideData.type) {
      case 'title':
        return <TitleSlide data={currentSlideData} />;
      case 'content':
        return <ContentSlide data={currentSlideData} />;
      case 'comparison':
        return <ComparisonSlide data={currentSlideData} />;
      case 'table':
        return <TableSlide data={currentSlideData} />;
      case 'cards':
        return <CardsSlide data={currentSlideData} />;
      case 'list':
        return <ListSlide data={currentSlideData} />;
      default:
        return <ContentSlide data={currentSlideData} />;
    }
  };

  return (
    <main className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Progress Bar */}
      <ProgressBar current={currentSlide} total={slides.length} />

      {/* Slide Content */}
      <AnimatePresence mode="wait" custom={direction}>
        <Slide key={currentSlide} isActive={true} direction={direction}>
          {renderSlideContent()}
        </Slide>
      </AnimatePresence>

      {/* Navigation */}
      <SlideNavigator
        current={currentSlide}
        total={slides.length}
        onPrev={prevSlide}
        onNext={nextSlide}
        titles={slides.map((s) => s.title)}
      />
    </main>
  );
}
