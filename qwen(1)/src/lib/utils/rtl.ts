// RTL Utility Functions for Arabic-First Layout

/**
 * Returns the appropriate direction based on language
 */
export function getDirection(lang: 'ar' | 'en'): 'rtl' | 'ltr' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

/**
 * Mirrors an icon or element for RTL layout
 */
export function mirrorForRTL(condition: boolean): string {
  return condition ? 'scale-x-[-1]' : '';
}

/**
 * Returns logical CSS property equivalents for RTL support
 */
export const logicalProps = {
  marginStart: 'marginInlineStart',
  marginEnd: 'marginInlineEnd',
  paddingStart: 'paddingInlineStart',
  paddingEnd: 'paddingInlineEnd',
  insetStart: 'insetInlineStart',
  insetEnd: 'insetInlineEnd',
};

/**
 * Checks if reduced motion is preferred
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Safe scroll into view with reduced motion support
 */
export function safeScrollIntoView(element: HTMLElement | null, behavior: ScrollBehavior = 'smooth'): void {
  if (!element) return;
  
  if (prefersReducedMotion()) {
    element.scrollIntoView({ behavior: 'auto' });
  } else {
    element.scrollIntoView({ behavior });
  }
}
