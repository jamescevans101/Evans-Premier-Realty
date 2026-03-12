import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Evans Premier Brand System
        navy: {
          DEFAULT: '#071822',
          50: '#E8EBF0',
          100: '#C5CDD9',
          200: '#9FAFC1',
          300: '#7991A9',
          400: '#5C7A98',
          500: '#3F6387',
          600: '#2E5070',
          700: '#1E3D58',
          800: '#132B41',
          900: '#071822',
        },
        blue: {
          DEFAULT: '#0091E1',
          50: '#EBF3FB',
          100: '#CCE1F5',
          200: '#AACFEE',
          300: '#88BCE8',
          400: '#66AAE1',
          500: '#4498DB',
          600: '#2283CF',
          700: '#0091E1',
          800: '#1559A3',
          900: '#0E4484',
        },
        'brand-accent': '#0091E1',
        'brand-white': '#F9F9F9',
        'brand-charcoal': '#071822',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        // shadcn/ui CSS variable tokens
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
      },
      fontFamily: {
        sans: ['var(--font-roboto)', 'Arial', 'sans-serif'],
        display: ['var(--font-roboto-slab)', 'serif'],
      },
      fontSize: {
        'idx-min': ['14px', '20px'], // Minimum IDX compliance font size
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to bottom, rgba(10, 22, 40, 0.7), rgba(10, 22, 40, 0.85))',
        'card-gradient': 'linear-gradient(to top, rgba(10, 22, 40, 0.9), transparent)',
      },
      boxShadow: {
        'card': '0 2px 12px rgba(10, 22, 40, 0.08)',
        'card-hover': '0 8px 30px rgba(10, 22, 40, 0.15)',
        'nav': '0 1px 3px rgba(10, 22, 40, 0.12)',
      },
      borderRadius: {
        'lg': 'var(--radius)',
        'md': 'calc(var(--radius) - 2px)',
        'sm': 'calc(var(--radius) - 4px)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
}

export default config
