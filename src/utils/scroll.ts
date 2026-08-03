import Lenis from "lenis";

export function scrollToSection(href: string) {
  const element = document.querySelector(href.toLowerCase()) as HTMLElement | null;

  if (element) {
    const lenis = (window as unknown as { lenis: Lenis }).lenis;
    if (lenis) {
      lenis.scrollTo(element, { offset: -80 }); // Offset for navigation bar
    } else {
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";
      element.scrollIntoView({ behavior, block: "start" });
    }
  }
}
