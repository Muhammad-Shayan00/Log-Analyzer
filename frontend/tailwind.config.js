/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: 'var(--card)',
        'card-foreground': 'var(--card-foreground)',
        popover: 'var(--popover)',
        'popover-foreground': 'var(--popover-foreground)',
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        outline: 'var(--ring)',
        primary: '#A78BFA',
        'primary-dark': '#7C3AED',
        secondary: '#6366F1',
        accent: '#8B5CF6',
        'cyber-pink': '#EC4899',
        'cyber-purple': '#A78BFA',
        'cyber-blue': '#6366F1',
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
      },
      backgroundColor: {
        'bg-primary': '#0a0a1a',
        'bg-secondary': '#0f0f1f',
        'bg-tertiary': '#1a1a2a',
      },
      textColor: {
        'text-primary': '#f7fafc',
        'text-secondary': '#e2e8f0',
        'text-muted': '#a0aec0',
        'text-cyber': '#68d391',
      },
    },
  },
  plugins: [],
}
