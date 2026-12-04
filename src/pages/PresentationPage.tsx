import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { TOTAL_SLIDES, useApp } from '../context/AppContext';
import { SlideNavigation } from '../components/layout/SlideNavigation';
import { Slide1_Title } from '../slides/Slide1_Title';
import { Slide2_GoalRoadmap } from '../slides/Slide2_GoalRoadmap';
import { Slide3_ThreatsComparison } from '../slides/Slide3_ThreatsComparison';
import { Slide4_Pipeline } from '../slides/Slide4_Pipeline';
import { Slide5_SOAR } from '../slides/Slide5_SOAR';
import { Slide6_SOCDashboard } from '../slides/Slide6_SOCDashboard';
import { Slide7_ChallengesGovernance } from '../slides/Slide7_ChallengesGovernance';

const SLIDES = [
  Slide1_Title,
  Slide2_GoalRoadmap,
  Slide3_ThreatsComparison,
  Slide4_Pipeline,
  Slide5_SOAR,
  Slide6_SOCDashboard,
  Slide7_ChallengesGovernance,
];

export function PresentationPage() {
  const { activeSlide, slideDirection, dir, nextSlide, prevSlide, goToSlide } = useApp();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (dir === 'rtl') prevSlide();
        else nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (dir === 'rtl') nextSlide();
        else prevSlide();
      } else if (e.key === ' ' || e.key === 'PageDown') {
        if (target?.tagName !== 'BUTTON' && target?.tagName !== 'A') {
          e.preventDefault();
          nextSlide();
        }
      } else if (e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(TOTAL_SLIDES - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dir, nextSlide, prevSlide, goToSlide]);

  const ActiveSlideComponent = SLIDES[activeSlide] ?? Slide1_Title;
  const xOffset = shouldReduceMotion ? 0 : (dir === 'rtl' ? -1 : 1) * slideDirection * 24;

  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] flex-col justify-between aegis-grid-bg">
      <main className="flex-1 flex items-center justify-center overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, x: xOffset }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -xOffset }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full"
          >
            <ActiveSlideComponent />
          </motion.div>
        </AnimatePresence>
      </main>

      <SlideNavigation />
    </div>
  );
}
