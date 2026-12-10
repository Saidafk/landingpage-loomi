// Configuration commune à toutes les pages (autrefois répétée dans chaque page pour le CDN)
module.exports = {
  content: ['./index.html', './footer/*.html', './js/*.js'],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFFFF',
        pearl: '#F5F5F7',
        ink: '#111113',
        muted: '#55555E',
        line: '#E5E5EA',
        signalBlue: '#1D63DC',
        signalGreen: '#15803D',
        signalViolet: '#6D28D9',
        signalAmber: '#B45309',
        orange: '#FFA949',
        rose: '#FCE0E5',
        creme: '#FFF3E6',
        coral: '#FFCB8E',
        lavender: '#B9B4F2',
        sky: '#8FB8FF',
        lime: '#E3EE8B'
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        titre: ['"Schibsted Grotesk"', '"Inter Tight"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
};
