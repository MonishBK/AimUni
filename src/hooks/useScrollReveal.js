import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    // Respect user's motion preferences
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal-on-scroll, .reveal-stagger, .reveal-left, .reveal-right').forEach((el) => {
        el.classList.add('is-revealed');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);

            // Clear residual stagger delays once entrance finishes
            if (entry.target.classList.contains('reveal-stagger')) {
              setTimeout(() => {
                Array.from(entry.target.children).forEach((child) => {
                  child.style.transitionDelay = '0s';
                });
              }, 1200);
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    const elements = document.querySelectorAll(
      '.reveal-on-scroll, .reveal-stagger, .reveal-left, .reveal-right'
    );
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

