// src/theme.ts
import { createStitches } from '@stitches/react';

export const {
  styled,
  css,
  globalCss,
  keyframes,
  getCssText,
  theme,
  createTheme,
} = createStitches({
  theme: {
    colors: {
      primary: 'hsl(35,85%,45%)',
      background: 'hsl(30,20%,98%)',
      backgroundDark: 'hsl(30,20%,10%)',
      text: 'hsl(30,20%,15%)',
      textDark: 'hsl(30,20%,90%)',
    },
    fonts: {
      sans: 'Montserrat, system-ui, sans-serif',
      serif: 'Playfair Display, serif',
    },
    radii: {
      round: '9999px',
      default: '8px',
    },
    space: {
      xs: '4px',
      sm: '8px',
      md: '16px',
      lg: '24px',
      xl: '32px',
    },
    media: {
      bp1: '(min-width: 640px)',
      bp2: '(min-width: 768px)',
      bp3: '(min-width: 1024px)',
    },
  },
  utils: {
    m: (value) => ({ margin: value }),
    p: (value) => ({ padding: value }),
    size: (value) => ({ width: value, height: value }),
    bc: (value) => ({ backgroundColor: value }),
    color: (value) => ({ color: value }),
  },
});

export const globalStyles = globalCss({
  '*': { margin: 0, padding: 0, boxSizing: 'border-box' },
  body: {
    fontFamily: '$sans',
    backgroundColor: '$background',
    color: '$text',
    transition: 'background-color 0.3s, color 0.3s',
  },
  '@media (prefers-color-scheme: dark)': {
    body: {
      backgroundColor: '$backgroundDark',
      color: '$textDark',
    },
  },
});
