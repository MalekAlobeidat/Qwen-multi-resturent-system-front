// Theme tokens for Luxury Fine Dining Restaurant
export const conceptTokens = {
  colors: {
    charcoal: '#0B0B0A',
    porcelain: '#F5EFE6',
    champagne: '#B08D57',
    champagneLight: '#C9A96A',
    champagneDark: '#8F7244',
  },
  typography: {
    arabic: 'IBM Plex Sans Arabic, Noto Naskh Arabic, system-ui, sans-serif',
    english: 'Cormorant Garamond, Georgia, serif',
  },
  spacing: {
    section: 'clamp(3rem, 8vw, 6rem)',
    card: 'clamp(1.5rem, 4vw, 2.5rem)',
  },
  radius: {
    card: '6px',
    pill: '9999px',
  },
  motion: {
    durationSlow: '600ms',
    durationMedium: '400ms',
    durationFast: '200ms',
    easingElegant: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
  },
};

export type ConceptTokens = typeof conceptTokens;
