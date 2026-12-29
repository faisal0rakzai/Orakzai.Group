import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#10100f',
        panel: '#181817',
        gold: { 300: '#e7c879', 400: '#d7b65f', 500: '#c6a653' },
        ivory: '#f4f0e7',
        muted: '#a8a69f'
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Arial', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif']
      },
      letterSpacing: { 'widest2': '.2em' },
      keyframes: {
        rise: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        orbit: { '0%': { transform: 'rotate(0deg)' }, '100%': { transform: 'rotate(360deg)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } }
      },
      animation: { rise: 'rise .8s cubic-bezier(.2,.8,.2,1) both', orbit: 'orbit 36s linear infinite', float: 'float 7s ease-in-out infinite' }
    }
  },
  plugins: []
};
export default config;
