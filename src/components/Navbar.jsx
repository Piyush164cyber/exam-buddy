import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Search, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

const NAV_ITEMS = [
  { label: 'Home', href: '#home', index: '01' },
  { label: 'About', href: '#about', index: '02' },
  { label: 'Founder', href: '#founder', index: '03' },
  { label: 'Explore PYQs', href: '#pyqs', index: '04' },
  { label: 'FAQs', href: '#faqs', index: '05' },
];

export default function Navbar({ onNavigate, onSearchClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner">
          <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} aria-label="Exam Buddy Home">
            <Logo compact={scrolled} />
          </a>

          <nav className="navbar__links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="navbar__link"
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="navbar__toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <nav className="mobile-nav__links">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-nav__link"
                  onClick={(e) => handleLinkClick(e, item.href)}
                >
                  <span>{item.label}</span>
                  <span className="mobile-nav__index">
                    {item.index} <ArrowUpRight size={16} style={{ verticalAlign: 'middle' }} />
                  </span>
                </a>
              ))}
            </nav>

            <div className="mobile-nav__credit">
              <span className="mono-label" style={{ color: '#6ee7b7' }}>
                Designed &amp; Developed by Piyush Sangwan
              </span>
              <span style={{ fontSize: '0.88rem', color: 'rgba(226, 245, 238, 0.82)' }}>
                An independent student-led DU PYQ initiative.
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
