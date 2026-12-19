/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFFFF',
        subtle: '#F8FAFC',
        ice: {
          50: '#F0F9FF',
          100: '#EFF6FF',
          200: '#DBEAFE',
        },
        navy: {
          950: '#071426',
          900: '#0B1F3A',
          800: '#112B4E',
          700: '#1A3A66',
        },
        cobalt: {
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#1E40AF',
        },
        sky: {
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
        },
        ink: {
          900: '#0F172A',
          600: '#475569',
          500: '#64748B',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body: ['"Manrope"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -8px rgba(11, 31, 58, 0.08)',
        elevated: '0 12px 32px -10px rgba(11, 31, 58, 0.16)',
        cobalt: '0 10px 26px -6px rgba(29, 78, 216, 0.38)',
      },
    },
  },
  plugins: [],
};