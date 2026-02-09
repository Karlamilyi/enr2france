/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '375px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      '3xl': '1920px',
    },
    extend: {
      colors: {
        primary: {
          50: '#eef7ed',
          100: '#d5ecd2',
          200: '#abdba6',
          300: '#7dc476',
          400: '#55ad4d',
          500: '#3a9131',
          600: '#2d7427',
          700: '#255b20',
          800: '#1f491b',
          900: '#1a3d17',
          950: '#0d210b',
        },
        accent: {
          50: '#eff8ff',
          100: '#dbeffe',
          200: '#bfe3fe',
          300: '#93d1fd',
          400: '#60b5fa',
          500: '#3b96f6',
          600: '#2578eb',
          700: '#1d62d8',
          800: '#1e50af',
          900: '#1e468a',
          950: '#172b54',
        },
        dark: {
          800: '#1a1a2e',
          900: '#0f0f1a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
