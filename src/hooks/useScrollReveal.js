import { useEffect } from 'react';

/**
 * Observes scroll-reveal targets and reveals them once on intersection.
 * Accepts dependency keys so newly filtered elements are observed cleanly.
 */
export function useScrollReveal(deps = []) {
  useEffect(() => {
    const elements = document.querySelectorAll(
      '.line-mask, .reveal, .card-warm, #contactForm, .helix-viewport'
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    elements.forEach((el) => {
      if (el.classList.contains('visible')) return;

      if (!el.classList.contains('line-mask')) {
        el.classList.add('reveal');
      }

      const parentRow = el.closest('.row');
      if (parentRow) {
        const siblings = Array.from(
          parentRow.querySelectorAll('.card-warm, .skill-card, .stat-card')
        );
        const siblingIndex = siblings.indexOf(el);
        if (siblingIndex > 0) {
          el.classList.add(`stagger-${Math.min(siblingIndex, 4)}`);
        }
      }

      observer.observe(el);
    });

    return () => observer.disconnect();
  }, deps);
}
