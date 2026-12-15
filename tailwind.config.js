/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        canvas: '#0E120F',
        surface: '#151B17',
        elevated: '#1B241E',
        fg: '#E5EBE7',
        'fg-muted': '#9BA99F',
        accent: {
          DEFAULT: '#B4C5BA',
          secondary: '#899C91',
        },
        line: '#29352D',
        /* Semantic aliases */
        bg: '#0E120F',
        'surface-elevated': '#1B241E',
        text: '#E5EBE7',
        'text-secondary': '#9BA99F',
        'text-muted': '#9BA99F',
        primary: '#B4C5BA',
        border: '#29352D',
      },
      letterSpacing: {
        'tight-display': '-0.035em',
        'tight-heading': '-0.025em',
        editorial: '0.16em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
