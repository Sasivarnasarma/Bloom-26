export function scrollToSection(href: string) {
  const element = document.querySelector(href.toLowerCase()) as HTMLElement | null;

  if (element) {
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(element, { offset: -80 }); // Offset for navigation bar
    } else {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}
