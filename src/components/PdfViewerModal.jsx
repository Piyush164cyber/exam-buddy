import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink } from 'lucide-react';
import { resolveAssetUrl } from '../data/pyqConfig';

export default function PdfViewerModal({ chapter, subject, onClose }) {
  useEffect(() => {
    if (!chapter) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chapter, onClose]);

  const pdfUrl = chapter?.pdf ? resolveAssetUrl(chapter.pdf) : '';
  const safeFileName = chapter && subject
    ? `${subject.id}-${chapter.id || chapter.number || 'pyq'}.pdf`
    : 'exam-buddy-pyq.pdf';

  return (
    <AnimatePresence>
      {chapter && (
        <motion.div
          className="pdf-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${chapter.name}`}
        >
          <motion.div
            className="pdf-modal"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pdf-modal__bar">
              <div>
                <div className="mono-label" style={{ color: 'var(--accent-blue)', fontSize: '0.62rem' }}>
                  {subject?.name} · {chapter.number ? `Chapter ${chapter.number}` : 'PYQ'}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    fontWeight: 600,
                    color: 'var(--ink-primary)',
                  }}
                >
                  {chapter.name}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chapter-btn chapter-btn--dl"
                >
                  <ExternalLink size={13} />
                  Open Tab
                </a>
                <a
                  href={pdfUrl}
                  download={safeFileName}
                  className="chapter-btn chapter-btn--view"
                >
                  <Download size={13} />
                  Download
                </a>
                <button
                  type="button"
                  className="drawer-close"
                  onClick={onClose}
                  aria-label="Close PDF viewer"
                  style={{ width: 34, height: 34 }}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <iframe
              title={`${subject?.name} — ${chapter.name}`}
              src={pdfUrl}
              className="pdf-modal__frame"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
