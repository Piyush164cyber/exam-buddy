import React, { Suspense, lazy, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react';
import { SITE_META } from '../data/pyqConfig';
import InstagramLogo from './InstagramLogo';
import Tilt3D from './Tilt3D';
import { WebGLErrorBoundary, HeroFallbackScene, isWebGLAvailable } from './WebGLErrorBoundary';

const HeroScene = lazy(() => import('./HeroScene'));

const lineVariants = {
  hidden: { y: '110%', opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: 0.14 + i * 0.09,
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function Hero({ onExplore, onWhy }) {
  const canRender3D = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return isWebGLAvailable();
  }, []);

  return (
    <section id="home" className="hero" aria-label="Exam Buddy Hero">
      <div className="hero__canvas-wrap">
        {canRender3D ? (
          <WebGLErrorBoundary>
            <Suspense fallback={<HeroFallbackScene />}>
              <HeroScene />
            </Suspense>
          </WebGLErrorBoundary>
        ) : (
          <HeroFallbackScene />
        )}
      </div>

      <div className="hero__vignette" aria-hidden="true" />

      <div className="container hero__content">
        <div className="hero__copy">
          <motion.div
            className="hero__meta-row"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="hero__pill">
              <span className="hero__pill-dot" />
              Open-Source DU PYQ Platform
            </span>
            <span className="mono-label">Semester 01 Live</span>
          </motion.div>

          <h1 className="hero__title">
            <span className="hero__title-line">
              <motion.span custom={0} initial="hidden" animate="visible" variants={lineVariants} style={{ display: 'block' }}>
                Your Buddy
              </motion.span>
            </span>
            <span className="hero__title-line">
              <motion.span custom={1} initial="hidden" animate="visible" variants={lineVariants} style={{ display: 'block' }}>
                Who Helps You
              </motion.span>
            </span>
            <span className="hero__title-line">
              <motion.span
                custom={2}
                initial="hidden"
                animate="visible"
                variants={lineVariants}
                className="hero__title-accent"
                style={{ display: 'block' }}
              >
                Excel in Exams.
              </motion.span>
            </span>
          </h1>

          {/* Special highlighted creator & Instagram DM card on front page */}
          <Tilt3D maxTilt={6} className="hero__creator-tilt">
            <motion.div
              className="hero__creator-spotlight"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="hero__creator-top">
                <div className="hero__creator-badge">
                  <Sparkles size={13} />
                  <span>Creator</span>
                </div>
                <div className="hero__creator-info">
                  <span className="hero__creator-label">Designed &amp; Developed by</span>
                  <span className="hero__creator-name">{SITE_META.founder}</span>
                </div>
              </div>

              <a
                href={SITE_META.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__creator-ig"
                aria-label={`DM ${SITE_META.founder} on Instagram for improvements, feedback and bugs`}
              >
                <span className="hero__creator-ig-icon" aria-hidden="true">
                  <InstagramLogo size={42} />
                </span>
                <span className="hero__creator-ig-copy">
                  <span className="hero__creator-ig-handle">{SITE_META.instagramHandle}</span>
                  <span className="hero__creator-ig-sub">DM for improvements, feedback &amp; bugs</span>
                </span>
                <ArrowRight size={15} className="hero__creator-ig-arrow" />
              </a>
            </motion.div>
          </Tilt3D>

          <motion.p
            className="hero__supporting"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.54, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            {SITE_META.supportingLine}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.64, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <button type="button" className="btn btn--primary btn--hero-lg" onClick={onExplore}>
              Explore PYQs
              <ArrowDownRight size={19} />
            </button>
            <button type="button" className="btn btn--secondary" onClick={onWhy}>
              Why Exam Buddy?
              <ArrowRight size={14} />
            </button>
          </motion.div>
        </div>
      </div>

      <div className="container hero__bottom">
        <div className="hero__scroll-hint">
          <span className="hero__scroll-line" aria-hidden="true" />
          <span>Scroll to explore</span>
        </div>

        <div className="hero__stats">
          <div>
            <div className="hero__stat-val">01</div>
            <div className="hero__stat-lbl">Semester Live</div>
          </div>
          <div>
            <div className="hero__stat-val">09</div>
            <div className="hero__stat-lbl">Subjects Mapped</div>
          </div>
          <div>
            <div className="hero__stat-val">Open</div>
            <div className="hero__stat-lbl">Source &amp; Free</div>
          </div>
        </div>
      </div>
    </section>
  );
}
