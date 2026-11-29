import type { Config } from 'tailwindcss';

const config: Config = {
  future: {
    hoverOnlyWhenSupported: true,
  },
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        // Soft Slate + Sky Azure + Glassy UI System
        background: '#F8FAFA',
        foreground: '#1E293B',
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#1E293B',
        },
        popover: {
          DEFAULT: '#FFFFFF',
          foreground: '#1E293B',
        },
        primary: {
          DEFAULT: '#0284C7',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#F1F5F9',
          foreground: '#1E293B',
        },
        muted: {
          DEFAULT: '#F1F5F9',
          foreground: '#475569',
        },
        accent: {
          DEFAULT: '#E0F2FE',
          foreground: '#0284C7',
        },
        destructive: {
          DEFAULT: '#DC2626',
          foreground: '#FFFFFF',
        },
        border: '#E2E8F0',
        input: '#E2E8F0',
        ring: '#0284C7',

        // Neat Shader Reference Tokens (khusus NeatBackground WebGL)
        neat: {
          azure: '#00A2FF',
          aqua: '#D5ECEB',
          linen: '#EFE2CE',
          silver: '#E4E4E4',
          mint: '#F6FFFF',
        },

        // Semantic status tokens (terbatas di StatusBadge & Alert)
        status: {
          queueBg: '#F1F5F6',
          queueText: '#334155',
          washBg: '#EEF6FB',
          washText: '#005A94',
          ironBg: '#FEF7EA',
          ironText: '#92400E',
          readyBg: '#ECFEFF',
          readyText: '#0E7490',
          doneBg: '#ECFDF5',
          doneText: '#166534',
          unpaidBg: '#FEF2F2',
          unpaidText: '#B91C1C',
        },
      },
      borderRadius: {
        lg: '0.75rem',   // 12px — Card utama Swiss Style
        md: '0.5rem',    // 8px — Input & Button
        sm: '0.375rem',  // 6px — Badge / Tag
      },
    },
  },
  plugins: [],
};

export default config;
