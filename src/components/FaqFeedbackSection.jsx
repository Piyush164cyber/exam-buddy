import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Minus, MessageCircle, ArrowUpRight } from 'lucide-react';
import { FAQS, SITE_META } from '../data/pyqConfig';
import InstagramLogo from './InstagramLogo';
import Tilt3D from './Tilt3D';

gsap.registerPlugin(ScrollTrigger);

export default function FaqFeedbackSection() {
  const sectionRef = useRef(null);
  const [openIdx, setOpenIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.faq-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="faqs" ref={sectionRef} className="section section-border-top">
      <div className="container">
        <div className="faq-layout">
          {/* Left: FAQs */}
          <div>
            <span className="eyebrow faq-reveal">04 · Questions &amp; Answers</span>
            <h2 className="section-title faq-reveal" style={{ marginTop: '1.1rem', maxWidth: '14ch' }}>
              Frequently <em className="serif-accent">Asked.</em>
            </h2>
            <p className="section-subtitle faq-reveal" style={{ marginTop: '0.9rem', marginBottom: '2.25rem' }}>
              Quick answers about Exam Buddy, chapter PDFs, and how this open-source project grows.
            </p>

            <div className="faq-list faq-reveal">
              {FAQS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={idx} className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <span className="faq-question">{item.q}</span>
                      <span className="faq-icon" aria-hidden="true">
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p className="faq-answer">{item.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Instagram Feedback Card */}
          <div className="faq-reveal">
            <Tilt3D maxTilt={7}>
              <div className="feedback-card">
                <div className="feedback-card__badge">
                  <MessageCircle size={14} />
                  <span>Feedback &amp; Improvements</span>
                </div>

                <h3 className="feedback-card__title">
                  Have an idea?
                  <br />
                  <em className="serif-accent">DM for feedback.</em>
                </h3>

                <p className="feedback-card__text">
                  Exam Buddy is constantly improving for Delhi University students. Spotted a bug,
                  want to request a subject or chapter, or have suggestions on what to improve next?
                  Send a direct message on Instagram.
                </p>

                <div className="feedback-card__handle">
                  <InstagramLogo size={42} />
                  <div>
                    <div className="mono-label" style={{ fontSize: '0.62rem' }}>
                      Instagram
                    </div>
                    <div className="feedback-card__id">{SITE_META.instagramHandle}</div>
                  </div>
                </div>

                <a
                  href={SITE_META.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                  style={{ width: '100%', justifyContent: 'space-between' }}
                >
                  <span>Message on Instagram</span>
                  <ArrowUpRight size={15} />
                </a>

                <p className="feedback-card__note">
                  DMs are open for feedback, bugs &amp; what to improve next.
                </p>
              </div>
            </Tilt3D>
          </div>
        </div>
      </div>
    </section>
  );
}
