import { useEffect, useRef } from 'react';

/**
 * Accessible modal overlay controlled via React state with focus management.
 */
export default function Modal({ isOpen, onClose, sizeClass = 'modal-lg', wrapperClass = '', children }) {
  const contentRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    contentRef.current?.focus();

    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={`react-modal-overlay ${wrapperClass}`}
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`modal-dialog modal-dialog-centered ${sizeClass}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          ref={contentRef}
          tabIndex={-1}
          className="modal-content modal-warm"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
