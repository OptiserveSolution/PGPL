import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { LEGAL_DOCUMENTS, type LegalDocumentKey } from '../data/company';

interface LegalModalProps {
  activeDoc: LegalDocumentKey | null;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeDoc) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const doc = LEGAL_DOCUMENTS[activeDoc];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-forest-deep/70"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white border border-line-subtle w-full max-w-[680px] max-h-[90dvh] sm:max-h-[85vh] flex flex-col">
        <div className="px-5 sm:px-8 py-4 sm:py-5 border-b border-line-subtle flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold text-brand-green">
              {doc.noticeStatus}
            </p>
            <h2
              id="legal-modal-title"
              className="mt-1 font-editorial text-[19px] sm:text-[22px] text-ink-primary"
            >
              {doc.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${doc.title}`}
            className="inline-flex items-center justify-center w-11 h-11 text-ink-secondary hover:text-ink-primary border border-line-subtle rounded-[2px] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 sm:px-8 py-5 sm:py-6 overflow-y-auto overscroll-contain space-y-4 text-[14.5px] leading-[1.74] text-ink-secondary">
          {doc.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="px-5 sm:px-8 py-4 border-t border-line-subtle bg-canvas-secondary flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 min-h-[44px] text-[13.5px] font-semibold text-white bg-forest-deep hover:bg-brand-green-dark transition-colors rounded-[2px] cursor-pointer"
          >
            Close Notice
          </button>
        </div>
      </div>
    </div>
  );
}
