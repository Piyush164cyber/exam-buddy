import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, Download, FolderOpen, FileText } from 'lucide-react';
import { resolveAssetUrl } from '../data/pyqConfig';

export default function SubjectPanel({ subject, onClose, onViewPdf }) {
  const [chapterQuery, setChapterQuery] = useState('');

  useEffect(() => {
    setChapterQuery('');
  }, [subject?.id]);

  useEffect(() => {
    if (!subject) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [subject, onClose]);

  const validChapters = (subject?.chapters || []).filter((ch) => Boolean(ch.pdf));
  const filteredChapters = validChapters.filter((ch) => {
    if (!chapterQuery.trim()) return true;
    const q = chapterQuery.toLowerCase();
    return (
      ch.name?.toLowerCase().includes(q) ||
      ch.number?.toLowerCase().includes(q) ||
      ch.years?.toLowerCase().includes(q)
    );
  });

  return (
    <AnimatePresence>
      {subject && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            className="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={`${subject.name} chapters`}
          >
            <div className="drawer-header">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.6rem' }}>
                  <span className="mono-label" style={{ color: subject.accent || 'var(--accent-blue)' }}>
                    {subject.code}
                  </span>
                  <span className="badge badge--live">{subject.category}</span>
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.65rem, 3vw, 2.2rem)',
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    lineHeight: 1.08,
                  }}
                >
                  {subject.name}
                </h3>
                {subject.tagline && (
                  <p
                    style={{
                      fontSize: '0.92rem',
                      color: 'var(--ink-secondary)',
                      marginTop: '0.45rem',
                    }}
                  >
                    {subject.tagline}
                  </p>
                )}
              </div>

              <button
                type="button"
                className="drawer-close"
                onClick={onClose}
                aria-label="Close subject panel"
              >
                <X size={18} />
              </button>
            </div>

            <div className="drawer-body">
              {validChapters.length > 0 ? (
                <>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      marginBottom: '1.35rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span className="mono-label">
                      {validChapters.length} {validChapters.length === 1 ? 'Chapter' : 'Chapters'} Available
                    </span>
                    <input
                      type="search"
                      className="pyq-search"
                      style={{ width: 'min(260px, 100%)', padding: '0.55rem 1rem', fontSize: '0.84rem' }}
                      placeholder="Filter chapters..."
                      value={chapterQuery}
                      onChange={(e) => setChapterQuery(e.target.value)}
                      aria-label="Filter chapters"
                    />
                  </div>

                  {filteredChapters.length > 0 ? (
                    <div className="chapter-list">
                      {filteredChapters.map((chapter, idx) => {
                        const pdfUrl = resolveAssetUrl(chapter.pdf);
                        const fileName = `${subject.id}-${chapter.id || chapter.number || idx + 1}.pdf`;
                        return (
                          <div key={chapter.id || idx} className="chapter-row">
                            <div className="chapter-row__info">
                              <span className="chapter-row__num">
                                {chapter.number || String(idx + 1).padStart(2, '0')}
                              </span>
                              <div>
                                <div className="chapter-row__title">{chapter.name}</div>
                                <div className="chapter-row__meta">
                                  <FileText size={11} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                                  {chapter.years ? `PYQs: ${chapter.years}` : 'PDF Ready'}
                                </div>
                              </div>
                            </div>

                            <div className="chapter-row__actions">
                              <button
                                type="button"
                                className="chapter-btn chapter-btn--view"
                                onClick={() => onViewPdf(chapter, subject)}
                              >
                                <Eye size={13} />
                                View PDF
                              </button>
                              <a
                                href={pdfUrl}
                                download={fileName}
                                className="chapter-btn chapter-btn--dl"
                              >
                                <Download size={13} />
                                Download
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="drawer-empty" style={{ textAlign: 'center' }}>
                      <p className="drawer-empty__text" style={{ marginBottom: 0 }}>
                        No chapters match &ldquo;{chapterQuery}&rdquo;.
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <div className="drawer-empty">
                  <FolderOpen size={24} color={subject.accent || '#4F7CFF'} />
                  <h4 className="drawer-empty__title">Chapter PDFs Coming Soon</h4>
                  <p className="drawer-empty__text">
                    This subject is indexed and ready. Chapter-wise PYQ PDFs have not been uploaded
                    yet — so no placeholder files or broken links are shown here.
                  </p>
                  <div className="mono-label" style={{ marginBottom: '0.55rem', fontSize: '0.62rem' }}>
                    Repository Upload Folder
                  </div>
                  <code className="drawer-code">{subject.folderHint}</code>
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
