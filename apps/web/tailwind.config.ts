import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: '#000000',
          secondary: '#111111',
          tertiary: '#1A1A1A',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#A0A0A0',
          muted: '#666666',
        },
        border: {
          primary: '#333333',
          secondary: '#222222',
        },
        accent: {
          primary: '#007AFF',
          success: '#34C759',
          warning: '#FF9500',
          error: '#FF3B30',
        },
      },
      fontFamily: {
        sans: ['var(--font-space-mono)', 'monospace'],
      },
      maxWidth: {
        layout: '1265px', // Twitter's max width
      },
    },
  },
  plugins: [],
};

export default config; 