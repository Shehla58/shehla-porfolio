const HEADER_OFFSET_PX = 72;

/** Scroll so the section sits below the fixed header (smooth for nav clicks). */
export function scrollToSectionId(id: string, behavior: ScrollBehavior = 'smooth'): void {
  const target = document.getElementById(id);
  if (!target) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior: ScrollBehavior = prefersReducedMotion ? 'auto' : behavior;
  const top =
    target.getBoundingClientRect().top + window.scrollY - (id === 'home' ? 0 : HEADER_OFFSET_PX);

  window.scrollTo({ top: Math.max(0, top), behavior: scrollBehavior });
}
