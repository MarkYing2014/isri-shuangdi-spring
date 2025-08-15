/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary colors
        'primary-navy': '#0A1D3A',
        'isri-orange': '#FF6600', // ISRI orange color
        'accent-blue': '#1F4C8F',
        'action-blue': '#0A5BD3',
        'success-green': '#4FA833',
        
        // Text colors
        'text': '#111827',
        'subtext': '#4B5563',
        
        // UI colors
        'line': '#E5E7EB',
        'card-bg': '#FFFFFF',
        'section-bg': '#F8FAFC',
      },
      fontFamily: {
        'inter': ['var(--font-inter)', 'sans-serif'],
        'montserrat': ['var(--font-montserrat)', 'sans-serif'],
      },
      fontSize: {
        // Headline sizes with clamp
        'headline-1': 'clamp(2rem, 5vw, 3.5rem)', // 32px - 56px
      },
      lineHeight: {
        'body': '1.75', // 28px for 16px font
      },
      letterSpacing: {
        'tight': '-0.01em',
        'normal': '0em',
      },
    },
  },
  plugins: [],
}
