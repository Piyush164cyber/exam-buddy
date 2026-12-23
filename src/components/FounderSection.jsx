import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, ArrowUpRight } from 'lucide-react';
import { SITE_META, resolveAssetUrl } from '../data/pyqConfig';
import InstagramLogo from './InstagramLogo';
import Tilt3D from './Tilt3D';

gsap.registerPlugin(ScrollTrigger);

export default function FounderSection() {
  const sectionRef = useRef(null);
  const [photoLoaded, setPhotoLoaded] = useState(true);
  const [spinDeg, setSpinDeg] = useState(0);

  const handlePsSpin = () => {
    setSpinDeg((prev) => prev + 360);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.founder-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const photoUrl = resolveAssetUrl(SITE_META.founderPhoto);

  return (
    <section id="founder" ref={sectionRef} className="section section-border-top">
      <div className="container">
        <span className="eyebrow founder-reveal">02 · Meet the Founder</span>

        <h2 className="section-title founder-reveal" style={{ marginTop: '1.15rem', maxWidth: '18ch' }}>
          The Person Behind <em className="serif-accent">the Project.</em>
        </h2>

        <div className="founder__grid">
          {/* Editorial Portrait / Floatable Rotating PS Monogram */}
          <div className="founder__portrait-wrap founder-reveal">
            {photoLoaded ? (
              <Tilt3D maxTilt={8}>
                <div className="founder__frame">
                  <div className="founder__frame-grid" aria-hidden="true" />
                  <img
                    src={photoUrl}
                    alt={SITE_META.founder}
                    className="founder__photo"
                    loading="lazy"
                    onError={() => setPhotoLoaded(false)}
                  />
                  <div className="founder__frame-caption">
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.12rem',
                          fontWeight: 700,
                          color: 'var(--ink-primary)',
                        }}
                      >
                        {SITE_META.founder}
                      </div>
                      <div className="mono-label" style={{ fontSize: '0.62rem', marginTop: '0.18rem' }}>
                        Open-Source Student Project
                      </div>
                    </div>
                    <span className="mono-label" style={{ color: 'var(--accent-green)' }}>
                      DU
                    </span>
                  </div>
                </div>
              </Tilt3D>
            ) : (
              <div className="founder__ps-stage">
                <div className="founder__ps-float">
                  <button
                    type="button"
                    className="founder__ps-card"
                    style={{ transform: `rotateY(${spinDeg}deg) rotateX(${spinDeg % 720 === 0 ? 0 : 12}deg)` }}
                    onClick={handlePsSpin}
                    aria-label="Spin Piyush Sangwan monogram 360 degrees in 3D"
                    title="Click to spin 3D"
                  >
                    <span className="founder__ps-face founder__ps-face--front">
                      <div className="founder__frame-grid" aria-hidden="true" />
                      <span className="founder__monogram">PS</span>
                      <div className="founder__ps-meta">
                        <span className="mono-label" style={{ fontSize: '0.58rem', color: 'var(--accent-green)' }}>
                          DU · Click to spin
                        </span>
                      </div>
                    </span>
                    <span className="founder__ps-face founder__ps-face--back" aria-hidden="true">
                      <div className="founder__frame-grid" />
                      <span className="founder__monogram founder__monogram--back">PS</span>
                      <div className="founder__ps-meta">
                        <span className="mono-label" style={{ fontSize: '0.58rem', color: '#7dd3fc' }}>
                          Exam Buddy
                        </span>
                      </div>
                    </span>
                  </button>
                </div>

                <div className="founder__ps-caption">
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.06rem',
                      fontWeight: 700,
                      color: 'var(--ink-primary)',
                    }}
                  >
                    {SITE_META.founder}
                  </div>
                  <div className="mono-label" style={{ fontSize: '0.6rem', marginTop: '0.18rem' }}>
                    Open-Source Student Project
                  </div>
                </div>
              </div>
            )}

            <div className="founder__floating-folio" aria-hidden="true">
              <BookOpen size={18} color="#2DD4BF" />
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  marginTop: '0.65rem',
                  color: 'var(--ink-primary)',
                }}
              >
                Exam Buddy
              </div>
              <div className="mono-label" style={{ fontSize: '0.58rem', marginTop: '0.25rem' }}>
                Built for students
              </div>
            </div>
          </div>

          {/* Bio Content */}
          <div className="founder-reveal">
            <h3 className="founder__name">{SITE_META.founder}</h3>
            <p className="founder__role">{SITE_META.founderRole}</p>

            <div className="founder__bio">
              <p>
                Exam Buddy was born out of a challenge I experienced firsthand while preparing for
                university examinations: accessing well-structured, chapter-wise previous year
                questions was unnecessarily fragmented and time-consuming.
              </p>
              <p>
                Recognizing that thousands of fellow students face the exact same hurdle, I set out
                to design and build an open-source platform that brings essential academic resources
                together in one focused, effortless experience.
              </p>
              <p>
                As an independent, student-led initiative, every detail here is thoughtfully built
                to help you revise smarter, stay organised, and walk into exams with confidence.
              </p>
              <p style={{ color: 'var(--ink-primary)', fontWeight: 500, marginTop: '0.25rem' }}>
                Made from the bottom of my heart, for every student. ❤️
              </p>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <a
                href={SITE_META.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                <InstagramLogo size={20} />
                Instagram · {SITE_META.instagramHandle}
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="founder__signature">
              <div>
                <div className="mono-label" style={{ fontSize: '0.62rem' }}>
                  Initiative
                </div>
                <div style={{ fontSize: '0.95rem', color: 'var(--ink-primary)', marginTop: '0.2rem', fontWeight: 500 }}>
                  Open-Source &amp; Free
                </div>
              </div>
              <div>
                <div className="mono-label" style={{ fontSize: '0.62rem' }}>
                  Focus
                </div>
                <div style={{ fontSize: '0.95rem', color: 'var(--ink-primary)', marginTop: '0.2rem', fontWeight: 500 }}>
                  Chapter-Wise DU PYQs
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
