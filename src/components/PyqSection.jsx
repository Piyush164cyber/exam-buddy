import React, { useMemo, useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowUpRight,
  Lock,
  Search,
  Sparkles,
  X,
  BookOpen,
  Layers,
} from 'lucide-react';
import { SEMESTERS, countAvailableChapters } from '../data/pyqConfig';
import SubjectMotif from './SubjectMotif';
import Tilt3D from './Tilt3D';

gsap.registerPlugin(ScrollTrigger);

export default function PyqSection({ searchInputRef, onSelectSubject }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  // null = Semester Overview (Level 1) | number = Inside that Semester (Level 2)
  const [activeSemNum, setActiveSemNum] = useState(null);
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.pyq-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Auto-dismiss coming soon toast
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const activeSemester = useMemo(
    () => (activeSemNum ? SEMESTERS.find((s) => s.number === activeSemNum) : null),
    [activeSemNum]
  );

  // If user searches from the overview screen, jump cleanly into Semester 1 results
  const handleSearchChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (val.trim() && activeSemNum === null) {
      setActiveSemNum(1);
    }
  };

  const openSemester = (sem) => {
    if (!sem.available) {
      setToast(`${sem.label} PYQs are coming soon — Semester 1 is live now!`);
      return;
    }
    setActiveSemNum(sem.number);
    // Keep the newly revealed subjects view smoothly framed right at the top
    window.setTimeout(() => {
      stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const goBackToSemesters = () => {
    setQuery('');
    setActiveSemNum(null);
    window.setTimeout(() => {
      stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const filteredSubjects = useMemo(() => {
    const subjects = activeSemester?.subjects || [];
    if (!query.trim()) return subjects;
    const q = query.trim().toLowerCase();
    return subjects.filter((subj) => {
      const matchSubject =
        subj.name.toLowerCase().includes(q) ||
        subj.code.toLowerCase().includes(q) ||
        subj.category.toLowerCase().includes(q) ||
        (subj.tagline && subj.tagline.toLowerCase().includes(q));
      const matchChapter = subj.chapters.some(
        (ch) => Boolean(ch.pdf) && ch.name.toLowerCase().includes(q)
      );
      return matchSubject || matchChapter;
    });
  }, [activeSemester, query]);

  const totalPdfs = activeSemester ? countAvailableChapters(activeSemester) : 0;

  return (
    <section id="pyqs" ref={sectionRef} className="section section-border-top section--tint">
      <div className="container">
        <div className="pyq-header">
          <div>
            <span className="eyebrow pyq-reveal">03 · Chapter-Wise Archive</span>
            <h2 className="section-title pyq-reveal" style={{ marginTop: '1.15rem', maxWidth: '17ch' }}>
              Your Preparation <em className="serif-accent">Starts Here.</em>
            </h2>
            <p className="section-subtitle pyq-reveal" style={{ marginTop: '1rem' }}>
              {activeSemester
                ? `Exploring ${activeSemester.label} — select any subject to view or download chapter PDFs.`
                : 'Select your semester to step inside its chapter-wise PYQ archive.'}
            </p>
          </div>

          <div className="pyq-search-wrap pyq-reveal">
            <Search size={16} className="pyq-search-icon" />
            <input
              ref={searchInputRef}
              type="search"
              className="pyq-search"
              placeholder="Search subjects or chapters..."
              value={query}
              onChange={handleSearchChange}
              aria-label="Search subjects or chapters"
            />
            {query && (
              <button
                type="button"
                className="pyq-search-clear"
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {/* Drill-Down Animated Stage */}
        <div ref={stageRef} className="pyq-stage">
          <AnimatePresence mode="wait">
            {!activeSemester ? (
              /* ==============================================================
                 LEVEL 1: SEMESTER PORTAL VIEW (No subjects sitting below!)
                 ============================================================== */
              <motion.div
                key="semesters-view"
                className="pyq-portal-view"
                initial={{ opacity: 0, y: 26, scale: 0.96, rotateX: 6 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, y: -28, scale: 0.93, rotateX: -8, filter: 'blur(4px)' }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="semester-portal-grid" role="list" aria-label="Semesters">
                  {SEMESTERS.map((sem, idx) => {
                    const isLive = sem.available;
                    const subjCount = sem.subjects?.length || 0;
                    return (
                      <motion.div
                        key={sem.id}
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.055, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Tilt3D maxTilt={isLive ? 9 : 4} glare={isLive} className="sem-portal-tilt">
                          <button
                            type="button"
                            onClick={() => openSemester(sem)}
                            className={`sem-portal-card ${
                              isLive ? 'sem-portal-card--live' : 'sem-portal-card--soon'
                            }`}
                            aria-label={
                              isLive
                                ? `Open ${sem.label} — ${subjCount} subjects available`
                                : `${sem.label} — Coming soon`
                            }
                          >
                            {isLive && <span className="sem-portal-card__aura" aria-hidden="true" />}

                            <div className="sem-portal-card__top">
                              <span className="sem-portal-card__code">{sem.shortLabel}</span>
                              {isLive ? (
                                <span className="badge badge--live">
                                  <Sparkles size={10} />
                                  Available Now
                                </span>
                              ) : (
                                <span className="badge badge--soon">
                                  <Lock size={10} />
                                  Coming Soon
                                </span>
                              )}
                            </div>

                            <div className="sem-portal-card__body">
                              <div className="sem-portal-card__big-num">0{sem.number}</div>
                              <h3 className="sem-portal-card__title">{sem.label}</h3>
                              <p className="sem-portal-card__desc">
                                {isLive
                                  ? `${subjCount} subjects mapped · Tap to enter archive`
                                  : 'Chapter-wise archive being prepared'}
                              </p>
                            </div>

                            <div className="sem-portal-card__foot">
                              <span>
                                {isLive ? (
                                  <>
                                    <BookOpen size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                                    Enter Semester {sem.number}
                                  </>
                                ) : (
                                  'Locked · Updating Soon'
                                )}
                              </span>
                              <span className="sem-portal-card__arrow" aria-hidden="true">
                                {isLive ? <ArrowUpRight size={16} /> : <Lock size={13} />}
                              </span>
                            </div>
                          </button>
                        </Tilt3D>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Friendly toast when clicking Coming Soon semesters */}
                <AnimatePresence>
                  {toast && (
                    <motion.div
                      className="pyq-toast"
                      initial={{ opacity: 0, y: 12, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      role="status"
                    >
                      <Lock size={14} />
                      <span>{toast}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              /* ==============================================================
                 LEVEL 2: INSIDE SELECTED SEMESTER (Subjects appear right here!)
                 ============================================================== */
              <motion.div
                key={`semester-${activeSemester.number}`}
                className="pyq-inside-view"
                initial={{ opacity: 0, y: 36, scale: 0.94, rotateX: 8, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: 24, scale: 0.95, rotateX: -6, filter: 'blur(4px)' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Top Breadcrumb / Back Bar */}
                <div className="pyq-breadcrumb-bar">
                  <button
                    type="button"
                    className="pyq-back-btn"
                    onClick={goBackToSemesters}
                  >
                    <ArrowLeft size={15} />
                    <span>All Semesters</span>
                  </button>

                  <div className="pyq-inside-meta">
                    <span className="badge badge--live">
                      <Layers size={10} />
                      {activeSemester.shortLabel} · {activeSemester.subjects.length} Subjects
                    </span>
                    <span className="mono-label">
                      {totalPdfs > 0 ? `${totalPdfs} PDFs Ready` : 'Archive indexed — PDFs uploading'}
                    </span>
                  </div>
                </div>

                {/* Inside Subjects Grid — Staggered 3D Entrance */}
                {filteredSubjects.length > 0 ? (
                  <div className="subjects-grid">
                    {filteredSubjects.map((subject, idx) => {
                      const chapterCount = subject.chapters.filter((ch) => Boolean(ch.pdf)).length;
                      return (
                        <motion.div
                          key={subject.id}
                          initial={{ opacity: 0, y: 30, scale: 0.92, rotateY: -8 }}
                          animate={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
                          transition={{
                            delay: 0.08 + idx * 0.055,
                            duration: 0.52,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          style={{ display: 'flex' }}
                        >
                          <Tilt3D maxTilt={9} className="subject-tilt-wrap">
                            <button
                              type="button"
                              className="subject-tile"
                              style={{
                                '--tile-accent': subject.accent,
                                '--tile-accent-soft': `${subject.accent}1a`,
                              }}
                              onClick={() => onSelectSubject(subject)}
                            >
                              <SubjectMotif
                                motif={subject.motif}
                                color={subject.accent}
                                glyph={subject.glyph}
                              />

                              <div className="subject-tile__header">
                                <span className="subject-tile__code">{subject.code}</span>
                                <span className="subject-tile__category">{subject.category}</span>
                              </div>

                              <div className="subject-tile__body">
                                <h3 className="subject-tile__name">{subject.name}</h3>
                                {subject.tagline && (
                                  <p className="subject-tile__tagline">{subject.tagline}</p>
                                )}
                              </div>

                              <div className="subject-tile__footer">
                                <span>
                                  {chapterCount > 0
                                    ? `${chapterCount} Chapter${chapterCount === 1 ? '' : 's'} Ready`
                                    : 'Open Subject Archive'}
                                </span>
                                <span className="subject-tile__arrow" aria-hidden="true">
                                  <ArrowUpRight size={14} />
                                </span>
                              </div>
                            </button>
                          </Tilt3D>
                        </motion.div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="empty-search">
                    <p style={{ fontSize: '1.05rem', color: 'var(--ink-primary)', marginBottom: '0.5rem' }}>
                      No subjects or chapters found for &ldquo;{query}&rdquo;
                    </p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', marginBottom: '1.25rem' }}>
                      Try searching for Chemistry, English, Mathematics, Science, or Hindi.
                    </p>
                    <button type="button" className="btn btn--secondary" onClick={() => setQuery('')}>
                      Reset Search
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
