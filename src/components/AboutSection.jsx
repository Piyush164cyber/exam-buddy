import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, SearchX, Users, Layers, CheckCircle2, AlertCircle } from 'lucide-react';
import Tilt3D from './Tilt3D';
import SubjectMotif from './SubjectMotif';

gsap.registerPlugin(ScrollTrigger);

const PRINCIPLES = [
  {
    num: '01',
    icon: Code2,
    tag: 'Free Forever',
    title: 'An Open-Source Project',
    text: 'Exam Buddy is built openly and freely for students — no paywalls, no accounts, no ads, and no hidden barriers.',
  },
  {
    num: '02',
    icon: SearchX,
    tag: 'Real Friction',
    title: 'Started From a Real Problem',
    text: 'I personally struggled to find organised, chapter-wise PYQs before exams instead of wasting hours digging through scattered PDFs and chats.',
  },
  {
    num: '03',
    icon: Users,
    tag: 'Student First',
    title: 'Built Because Others Face It Too',
    text: 'Once I realised almost every student around me faces the exact same problem, I decided to build one clean platform that solves it for all of us.',
  },
  {
    num: '04',
    icon: Layers,
    tag: 'Focused Prep',
    title: 'Chapter-Wise, Calm & Fast',
    text: 'Every subject is organised neatly chapter by chapter so you spend your time actually studying and spotting exam patterns.',
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 4, y: -8 });
  const [mode, setMode] = useState('after'); // 'before' | 'after'
  const [fanned, setFanned] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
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

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x: y, y: x });
  };

  return (
    <section id="about" ref={sectionRef} className="section section-border-top section--tint">
      <div className="container">
        <span className="eyebrow about-reveal">01 · The Idea</span>

        <h2 className="section-title about-reveal" style={{ marginTop: '1.15rem', maxWidth: '18ch' }}>
          Not Just Another <em className="serif-accent">PYQ Website.</em>
        </h2>

        <p className="section-subtitle about-reveal" style={{ marginTop: '1.05rem' }}>
          An open-source student project built to solve a real problem I faced myself.
        </p>

        <div className="about__grid">
          <div>
            {/* Editorial Story Callout Card */}
            <Tilt3D maxTilt={4} className="about-reveal">
              <div className="about__story-card">
                <span className="about__story-quote" aria-hidden="true">&ldquo;</span>
                <div className="about__story-badge">Open-Source · Student-Led</div>
                <p className="about__story-text">
                  Exam Buddy is an open-source project. I built it because I ran into a frustrating
                  problem myself: finding properly organised, chapter-wise previous year questions
                  was way harder than it should be. Then I realised so many other students face the
                  exact same issue — so I decided to create this platform to make preparation
                  simpler for everyone.
                </p>
              </div>
            </Tilt3D>

            {/* 2x2 Tactile 3D Principle Cards */}
            <div className="about__cards">
              {PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <Tilt3D key={item.num} maxTilt={7} className="about-reveal about__card-tilt">
                    <article className="about__card">
                      <div className="about__card-top">
                        <span className="about__card-icon" aria-hidden="true">
                          <Icon size={18} />
                        </span>
                        <span className="about__card-num">{item.num}</span>
                      </div>

                      <h3 className="about__card-title">{item.title}</h3>
                      <p className="about__card-text">{item.text}</p>

                      <div className="about__card-foot">
                        <span className="about__card-tag">{item.tag}</span>
                      </div>
                    </article>
                  </Tilt3D>
                );
              })}
            </div>
          </div>

          {/* Interactive 3D Floating Dossier with Before / After Toggle */}
          <div className="dossier-column about-reveal">
            <div className="dossier-switch" role="tablist" aria-label="Compare before and after">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'before'}
                className={`dossier-switch__btn ${mode === 'before' ? 'dossier-switch__btn--active' : ''}`}
                onClick={() => setMode('before')}
              >
                Before
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'after'}
                className={`dossier-switch__btn ${mode === 'after' ? 'dossier-switch__btn--active' : ''}`}
                onClick={() => setMode('after')}
              >
                With Exam Buddy
              </button>
            </div>

            <div
              className="dossier-stage"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setTilt({ x: 4, y: -8 })}
            >
              <div
                className={`dossier-3d ${fanned ? 'dossier-3d--fanned' : ''}`}
                role="button"
                tabIndex={0}
                aria-pressed={fanned}
                aria-label={fanned ? 'Stack chemistry cards back together' : 'Click to split Organic, Inorganic, and Physical Chemistry cards'}
                onClick={() => setFanned((prev) => !prev)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFanned((prev) => !prev);
                  }
                }}
                style={{
                  transform: fanned
                    ? 'rotateX(0deg) rotateY(0deg)'
                    : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                }}
              >
                {/* LEFT CARD — Organic Chemistry */}
                <div className={`dossier-layer dossier-layer--1 ${fanned ? 'dossier-layer--chem' : ''}`}>
                  {fanned ? (
                    <div className="dossier-chem-card">
                      <span className="mono-label" style={{ color: '#10B981' }}>
                        CHEM-01 · DSC-2
                      </span>
                      <div className="dossier-chem-motif">
                        <SubjectMotif motif="organic" color="#10B981" />
                      </div>
                      <div>
                        <h4 className="dossier-chem-title">Organic Chemistry</h4>
                        <p className="dossier-chem-sub">Molecular structures &amp; reaction mechanisms</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <span className="mono-label">DU // ARCHIVE</span>
                      <span className="mono-label">SEMESTER 01 →</span>
                    </>
                  )}
                </div>

                {/* RIGHT CARD — Physical Chemistry */}
                <div className={`dossier-layer dossier-layer--2 ${fanned ? 'dossier-layer--chem' : ''}`}>
                  {fanned ? (
                    <div className="dossier-chem-card">
                      <span className="mono-label" style={{ color: '#6EE7B7' }}>
                        CHEM-03 · DSC-3
                      </span>
                      <div className="dossier-chem-motif">
                        <SubjectMotif motif="physical" color="#6EE7B7" />
                      </div>
                      <div>
                        <h4 className="dossier-chem-title">Physical Chemistry</h4>
                        <p className="dossier-chem-sub">Thermodynamics, kinetics &amp; equilibria</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <span className="mono-label" style={{ color: 'var(--accent-green)' }}>
                        OPEN SOURCE · DU
                      </span>
                      <span className="mono-label">9 SUBJECTS INDEXED</span>
                    </>
                  )}
                </div>

                {/* CENTER CARD — Inorganic Chemistry when fanned, or stacked Clean Prep card */}
                <div className={`dossier-layer dossier-layer--3 ${mode === 'before' && !fanned ? 'dossier-layer--messy' : ''} ${fanned ? 'dossier-layer--chem dossier-layer--chem-center' : ''}`}>
                  {fanned ? (
                    <div className="dossier-chem-card">
                      <span className="mono-label" style={{ color: '#2DD4BF' }}>
                        CHEM-02 · DSC-1
                      </span>
                      <div className="dossier-chem-motif">
                        <SubjectMotif motif="inorganic" color="#2DD4BF" />
                      </div>
                      <div>
                        <h4 className="dossier-chem-title">Inorganic Chemistry</h4>
                        <p className="dossier-chem-sub">Atomic structure, bonding &amp; periodicity</p>
                      </div>
                      <span className="mono-label" style={{ fontSize: '0.58rem', opacity: 0.72, marginTop: '0.25rem' }}>
                        Click to stack back
                      </span>
                    </div>
                  ) : (
                    <>
                      <div>
                        <span
                          className="mono-label"
                          style={{ color: mode === 'after' ? 'var(--accent-green)' : '#9b4a3e' }}
                        >
                          {mode === 'after' ? 'ORGANISED BY CHAPTER' : 'BEFORE EXAM BUDDY'}
                        </span>
                        <h3
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '2.2rem',
                            fontWeight: 400,
                            marginTop: '0.45rem',
                            lineHeight: 1.05,
                            color: 'var(--ink-primary)',
                          }}
                        >
                          {mode === 'after' ? (
                            <>
                              Clean Prep.
                              <br />
                              <em>Faster Revision.</em>
                            </>
                          ) : (
                            <>
                              Scattered Files.
                              <br />
                              <em style={{ color: '#9b4a3e' }}>Wasted Time.</em>
                            </>
                          )}
                        </h3>
                      </div>

                      <div className="dossier-lines">
                        <div className="dossier-line" />
                        <div className="dossier-line" />
                      </div>

                      {mode === 'after' ? (
                        <div className="dossier-chapters">
                          <div className="dossier-chapter-item">
                            <span>01 · Organic Chemistry</span>
                            <CheckCircle2 size={14} color="#2DD4BF" />
                          </div>
                          <div className="dossier-chapter-item">
                            <span>02 · Inorganic Chemistry</span>
                            <CheckCircle2 size={14} color="#2DD4BF" />
                          </div>
                          <div className="dossier-chapter-item">
                            <span>03 · Physical Chemistry</span>
                            <CheckCircle2 size={14} color="#2DD4BF" />
                          </div>
                          <div className="dossier-chapter-item">
                            <span>04 · GE English &amp; Math</span>
                            <CheckCircle2 size={14} color="#2DD4BF" />
                          </div>
                        </div>
                      ) : (
                        <div className="dossier-chapters">
                          <div className="dossier-chapter-item dossier-chapter-item--bad">
                            <span>IMG_2024_final_v2.pdf</span>
                            <AlertCircle size={14} color="#9b4a3e" />
                          </div>
                          <div className="dossier-chapter-item dossier-chapter-item--bad">
                            <span>chem_pyq_random_fwd.pdf</span>
                            <AlertCircle size={14} color="#9b4a3e" />
                          </div>
                          <div className="dossier-chapter-item dossier-chapter-item--bad">
                            <span>Drive link expired...</span>
                            <AlertCircle size={14} color="#9b4a3e" />
                          </div>
                          <div className="dossier-chapter-item dossier-chapter-item--bad">
                            <span>No chapter sorting</span>
                            <AlertCircle size={14} color="#9b4a3e" />
                          </div>
                        </div>
                      )}

                      <span className="dossier-tap-hint mono-label">
                        Click card to split 3 Chemistry subjects ↗
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
