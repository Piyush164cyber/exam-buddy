import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Loader from './components/Loader';
import ClickFx from './components/ClickFx';
import LightWave from './components/LightWave';
import Scroll3DElements from './components/Scroll3DElements';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import FounderSection from './components/FounderSection';
import PyqSection from './components/PyqSection';
import FaqFeedbackSection from './components/FaqFeedbackSection';
import SubjectPanel from './components/SubjectPanel';
import PdfViewerModal from './components/PdfViewerModal';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [viewerData, setViewerData] = useState(null); // { chapter, subject }

  const lenisRef = useRef(null);
  const searchInputRef = useRef(null);

  // Brief branded loader on initial visit
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  // Smooth scrolling via Lenis (respects reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll progress indicator
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Smooth anchor navigation
  const scrollToTarget = useCallback((selector) => {
    if (selector === '#home' || selector === 'top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.querySelector(selector);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSearchClick = useCallback(() => {
    scrollToTarget('#pyqs');
    window.setTimeout(() => {
      searchInputRef.current?.focus({ preventScroll: true });
    }, 650);
  }, [scrollToTarget]);

  const handleViewPdf = useCallback((chapter, subject) => {
    setViewerData({ chapter, subject });
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>
      <ClickFx />
      <LightWave />

      {/* Top Scroll Progress Bar */}
      <div className="scroll-progress" aria-hidden="true">
        <div
          className="scroll-progress__bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <Navbar onNavigate={scrollToTarget} onSearchClick={handleSearchClick} />

      <main className="main-stage">
        <Scroll3DElements />
        <Hero
          onExplore={() => scrollToTarget('#pyqs')}
          onWhy={() => scrollToTarget('#about')}
        />
        <AboutSection />
        <FounderSection />
        <PyqSection
          searchInputRef={searchInputRef}
          onSelectSubject={setSelectedSubject}
        />
        <FaqFeedbackSection />
      </main>

      <Footer onBackToTop={() => scrollToTarget('top')} />

      {/* Subject Chapter Drawer */}
      <SubjectPanel
        subject={selectedSubject}
        onClose={() => setSelectedSubject(null)}
        onViewPdf={handleViewPdf}
      />

      {/* Built-in PDF Viewer Modal */}
      <PdfViewerModal
        chapter={viewerData?.chapter}
        subject={viewerData?.subject}
        onClose={() => setViewerData(null)}
      />
    </>
  );
}
