/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Core brief palette
        ink: '#121212', // dark charcoal
        void: '#0A0A0B', // deeper than ink, for wells and gutters
        crimson: '#E32832', // primary accent
        web: '#F5F3EE', // web white (slightly warm so it reads as paper, not UI grey)
        // Offset-print misregistration accents (the Spider-Verse "printing error" look)
        cyanplate: '#00C2FF',
        magentaplate: '#FF1E8E',
        newsprint: '#EDE6D6', // caption-box paper
      },
      fontFamily: {
        display: ['"Archivo Black"', 'Impact', 'sans-serif'],
        body: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        poster: '-0.045em',
      },
      boxShadow: {
        // Hard offset shadow = comic panel ink trap. No blur anywhere on purpose.
        panel: '10px 10px 0 0 #E32832',
        'panel-sm': '6px 6px 0 0 #E32832',
        'panel-web': '8px 8px 0 0 #F5F3EE',
        press: '3px 3px 0 0 #0A0A0B',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translate3d(0,0,0)' },
          '100%': { transform: 'translate3d(-50%,0,0)' },
        },
        drift: {
          '0%,100%': { transform: 'translateY(-8px)' },
          '50%': { transform: 'translateY(8px)' },
        },
      },
      animation: {
        ticker: 'ticker 26s linear infinite',
        drift: 'drift 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
