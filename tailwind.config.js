/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#070709',       // deep near-black background
        ink: '#ececec',      // primary off-white
        muted: '#6b6b70',    // secondary grey text
        hud: 'rgb(var(--hud) / <alpha-value>)',      // cyber-blue (--hud is "r g b" in :root)
        'hud-dim': 'rgb(var(--hud-dim) / <alpha-value>)',
        line: '#1c1c20',     // grid / divider line
      },
      fontFamily: {
        display: ['Orbitron', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
