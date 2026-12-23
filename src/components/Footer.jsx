import React from 'react';
import { ArrowUp } from 'lucide-react';
import { SITE_META } from '../data/pyqConfig';
import InstagramLogo from './InstagramLogo';

export default function Footer({ onBackToTop }) {
  return (
    <footer className="footer">
      <div className="footer__ambient" aria-hidden="true" />
      <div className="container">
        <div className="footer__glass-panel">
          <div className="footer__top">
            <div>
              <div className="footer__wordmark">{SITE_META.name}</div>
              <p className="footer__tagline">{SITE_META.tagline}</p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              <a
                href={SITE_META.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__top-btn"
              >
                <InstagramLogo size={20} />
                {SITE_META.instagramHandle}
              </a>
              <button
                type="button"
                className="footer__top-btn"
                onClick={onBackToTop}
                aria-label="Back to top"
              >
                Back to Top
                <ArrowUp size={14} />
              </button>
            </div>
          </div>

          <div className="footer__bottom">
            <div className="footer__credits">
              <div className="footer__credit-main">
                Designed &amp; Developed by {SITE_META.founder}
              </div>
              <div className="footer__credit-sub">
                An open-source, independent student-led initiative.
              </div>
            </div>

            <div className="mono-label" style={{ color: 'var(--ink-secondary)' }}>
              Made with purpose. Built for students.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
