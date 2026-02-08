module.exports = {
   content: [
      './pages/**/*.js',
      './components/**/*.js'
   ],
   theme: {
      extend: {
         fontFamily: {
            'sans': 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial',
            'mono': 'JetBrains Mono, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
         },
         colors: {
            // AI Product Theme
            "ai-dark": "#0f172a",
            "ai-card": "rgba(30, 41, 59, 0.7)",
            "ai-accent": "#3b82f6",
            "ai-cyan": "#06b6d4",
            "ai-purple": "#8b5cf6",

            // Legacy Colors (kept for compatibility during migration)
            "legacy-text": "#212b32",
            "legacy-secondary-text": "#4c6272",
            "legacy-link": "#005eb8",
            "legacy-focus": "#ffeb3b",
            "legacy-border": "#d8dde0",
            "legacy-button": "#007f3b",
            "legacy-blue": "#005eb8",

            'blue': {
               '50': '#f2f7fb',
               '100': '#e6eff8',
               '200': '#bfd7ed',
               '300': '#99bfe3',
               '400': '#4d8ecd',
               '500': '#005eb8',
               '600': '#0055a6',
               '700': '#00478a',
               '800': '#00386e',
               '900': '#002e5a'
            },
         },
         animation: {
            'blob': 'blob 7s infinite',
            'float': 'float 6s ease-in-out infinite',
            'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
            'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
         },
         keyframes: {
            blob: {
               '0%': { transform: 'translate(0px, 0px) scale(1)' },
               '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
               '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
               '100%': { transform: 'translate(0px, 0px) scale(1)' },
            },
            float: {
               '0%, 100%': { transform: 'translateY(0)' },
               '50%': { transform: 'translateY(-20px)' },
            },
            fadeInUp: {
               '0%': { opacity: '0', transform: 'translateY(20px)' },
               '100%': { opacity: '1', transform: 'translateY(0)' },
            },
            pulseGlow: {
               '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)' },
               '50%': { opacity: '.8', boxShadow: '0 0 10px rgba(59, 130, 246, 0.2)' },
            }
         }
      }
   },
   variants: {},
   plugins: [
      require('@tailwindcss/forms')
   ],
}

