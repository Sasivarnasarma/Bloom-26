import { useEffect } from "react";
import Lenis from "lenis";

export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    // Expose for manual scrolling from navigation
    (window as any).lenis = lenis;

    let frame = 0;

    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }

    frame = requestAnimationFrame(raf);

    // Handle hash navigation on initial load (case-insensitive)
    if (window.location.hash) {
      const hash = window.location.hash.toLowerCase();
      setTimeout(() => {
        const target = document.querySelector(hash);
        if (target) {
          lenis.scrollTo(target, { immediate: true });
        }
      }, 100);
    }

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);
}
