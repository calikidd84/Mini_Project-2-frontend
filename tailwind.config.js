/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-pink': '#ff2ecb',
        'neon-cyan': '#00fff7',
        'neon-yellow': '#ffe347',
      },
      boxShadow: {
        'neon-pink': '0 0 16px #ff2ecb, 0 0 32px #ff2ecb44',
        'neon-cyan': '0 0 16px #00fff7, 0 0 32px #00fff744',
        'neon-yellow': '0 0 16px #ffe347, 0 0 32px #ffe34744',
      },
      dropShadow: {
        'neon-pink': '0 0 8px #ff2ecb',
        'neon-cyan': '0 0 8px #00fff7',
        'neon-yellow': '0 0 8px #ffe347',
      },
      backgroundImage: {
        'arena-lighting': 'radial-gradient(ellipse at 50% 60%, #fff2, #ff2ecb22 40%, #00fff722 70%, #181a20 100%)',
      },
      borderColor: {
        'neon-pink': '#ff2ecb',
        'neon-cyan': '#00fff7',
        'neon-yellow': '#ffe347',
      },
      textColor: {
        'neon-pink': '#ff2ecb',
        'neon-cyan': '#00fff7',
        'neon-yellow': '#ffe347',
      },
    },
  },
  plugins: [],
};
