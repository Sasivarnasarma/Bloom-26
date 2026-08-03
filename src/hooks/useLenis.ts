import { useEffect } from "react";
import Lenis from "lenis";

export function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    // Expose for manual scrolling from navigation
    (window as unknown as { lenis: Lenis }).lenis = lenis;

    let frame = 0;

    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }

    frame = requestAnimationFrame(raf);

    // Handle hash navigation on initial load (case-insensitive)
    if (window.location.hash) {
      const hash = window.location.hash.toLowerCase();

      const scrollOnLoad = () => {
        const target = document.querySelector(hash) as HTMLElement | null;
        if (target) {
          lenis.scrollTo(target, { offset: -80 }); // smooth scroll, with nav offset
        }
      };

      // Check if preloader is active. If so, wait for it to finish.
      if (document.querySelector(".preloader-screen")) {
        window.addEventListener("preloader-finished", scrollOnLoad, { once: true });
      } else {
        setTimeout(scrollOnLoad, 100);
      }
    }

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      delete (window as unknown as { lenis?: Lenis }).lenis;
    };
  }, []);
}
