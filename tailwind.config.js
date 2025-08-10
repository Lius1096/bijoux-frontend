module.exports = {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 2s forwards',  // Animation de fade-in pour le texte et le bouton
        'pulse-heart': 'pulse-heart 1s infinite ease-in-out', // Animation de battement de cœur
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },  // Invisible au départ
          '100%': { opacity: 1 }, // Devient visible à la fin
        },
        'pulse-heart': {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' }, // Le texte grossit légèrement
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
