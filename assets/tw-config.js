// Konfiguracja Tailwinda (CDN) wspólna dla wszystkich podstron.
tailwind.config = {
  theme: {
    extend: {
      colors: {
        paper: '#F6F4EC',
        sand: '#E7E1D0',
        mint: { DEFAULT: '#E3EEDC', dark: '#CFE0C4' },
        ink: '#14231C',
        moss: '#33463B',
        leaf: { DEFAULT: '#1F6B45', dark: '#17533A' },
        lime: { DEFAULT: '#C8E66B', dark: '#B3D452' },
        coral: '#E9643F'
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif']
      }
    }
  }
};
