/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: '#07080D',
        slatecard: '#10131C',
        electric: '#3B82F6',
        neoncyan: '#00D9FF',
        violetglow: '#8B5CF6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'glow-blue': '0 0 30px -5px rgba(59, 130, 246, 0.35)',
        'glow-cyan': '0 0 30px -5px rgba(0, 217, 255, 0.35)',
        'glow-purple': '0 0 30px -5px rgba(139, 92, 246, 0.35)',
      },
    },
  },
  plugins: [],
};
