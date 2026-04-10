/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'bg-deep': '#0a0e17',
        'primary': '#00ff9f',
        'accent': '#00b4d8',
        'danger': '#ff003c',
        'surface': '#111827',
        'text-main': '#e2e8f0',
        'text-muted': '#94a3b8',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
        sans: ['Inter', 'Space Grotesk', 'sans-serif'],
      },
      animation: {
        'blink': 'blink 1s step-end infinite',
        'glitch': 'glitch 2s infinite',
        'scan': 'scan 3s linear infinite',
        'fadeIn': 'fadeIn 0.6s ease forwards',
        'slideUp': 'slideUp 0.6s ease forwards',
        'pulse-neon': 'pulseNeon 2s ease-in-out infinite',
        'matrix': 'matrix 20s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)', filter: 'none' },
          '20%': { transform: 'translate(-2px, 1px)', filter: 'hue-rotate(90deg)' },
          '40%': { transform: 'translate(2px, -1px)', filter: 'hue-rotate(-90deg)' },
          '60%': { transform: 'translate(-1px, 2px)', filter: 'none' },
          '80%': { transform: 'translate(1px, -2px)', filter: 'hue-rotate(180deg)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulseNeon: {
          '0%, 100%': { boxShadow: '0 0 5px #00ff9f, 0 0 10px #00ff9f' },
          '50%': { boxShadow: '0 0 10px #00ff9f, 0 0 25px #00ff9f, 0 0 50px #00ff9f' },
        },
        matrix: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      boxShadow: {
        'neon': '0 0 5px #00ff9f, 0 0 15px #00ff9f40',
        'neon-cyan': '0 0 5px #00b4d8, 0 0 15px #00b4d840',
        'neon-red': '0 0 5px #ff003c, 0 0 15px #ff003c40',
        'card': '0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
      },
    },
  },
  plugins: [],
};
