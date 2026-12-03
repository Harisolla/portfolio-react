import { useEffect, useState } from 'react';

/**
 * Cycles through an array of phrases with a typewriter effect.
 */
export function useTypewriter(phrases) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (!phrases || phrases.length === 0) return;

    let pIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timerId = null;

    function tick() {
      const chars = Array.from(phrases[pIndex]);
      let delay = 75;

      if (isDeleting) {
        charIndex--;
        setText(chars.slice(0, charIndex).join(''));
        delay = 35;
      } else {
        charIndex++;
        setText(chars.slice(0, charIndex).join(''));
        delay = 75;
      }

      if (!isDeleting && charIndex === chars.length) {
        delay = 1800;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        pIndex = (pIndex + 1) % phrases.length;
        delay = 400;
      }

      timerId = window.setTimeout(tick, delay);
    }

    timerId = window.setTimeout(tick, 500);

    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [phrases]);

  return text;
}
