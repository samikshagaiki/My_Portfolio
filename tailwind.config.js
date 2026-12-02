/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Solid Light Pastel Palette (Strictly NO Gradients)
        canvas: '#F8F3E9',
        surface: '#FFF9EF',
        pastelBlue: '#AFC4D8',
        pastelLavender: '#D7C9DF',
        pastelPeach: '#E9BFAE',
        pastelSage: '#C5D3C0',
        pastelButter: '#E8D99A',
        ink: '#2D2926',
        inkMuted: '#665D57',
        inkLight: '#8A7F77',
        borderSolid: '#2D2926',
        borderSubtle: '#E4DCD0',

        // Solid Dark Harmony Palette
        darkCanvas: '#191817',
        darkSurface: '#252321',
        darkCard: '#2F2C29',
        darkBlue: '#829DB6',
        darkLavender: '#9B8BA8',
        darkTerracotta: '#B98474',
        darkSage: '#81927A',
        darkGold: '#B5A45F',
        darkInk: '#F5EFE4',
        darkInkMuted: '#B8AEA3',
        darkBorderSolid: '#4A4540',
        darkBorderSubtle: '#33302C',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Newsreader', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'solid-sm': '2px 2px 0px #2D2926',
        'solid': '4px 4px 0px #2D2926',
        'solid-lg': '6px 6px 0px #2D2926',
        'solid-xl': '8px 8px 0px #2D2926',
        'solid-dark-sm': '2px 2px 0px #3D3834',
        'solid-dark': '4px 4px 0px #3D3834',
        'solid-dark-lg': '6px 6px 0px #3D3834',
        'solid-dark-xl': '8px 8px 0px #3D3834',
      }
    },
  },
  plugins: [],
};
