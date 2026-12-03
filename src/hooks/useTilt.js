import { useEffect, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';

/**
 * Attaches VanillaTilt to a DOM element and cleans up on unmount.
 */
export function useTilt(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    VanillaTilt.init(node, {
      max: 18,
      speed: 400,
      glare: true,
      'max-glare': 0.15,
      scale: 1.03,
      ...options,
    });

    return () => {
      node.vanillaTilt?.destroy();
    };
  }, []);

  return ref;
}
