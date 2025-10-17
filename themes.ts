export const themes = {
  "Retro 60s": {
    '--theme-bg-light': '#FDF4DC',
    '--theme-bg-dark': '#422800',
    '--theme-accent': '#E1701A',
    '--theme-secondary': '#65732F',
    '--theme-text-light': '#FDF4DC',
    '--theme-text-dark': '#422800',
    '--font-display': "'Lobster', cursive",
    '--font-body': "'DM Sans', sans-serif",
    '--shadow-retro': '4px 4px 0px #422800',
  },
  "Cyberpunk": {
    '--theme-bg-light': '#1A1A1A',
    '--theme-bg-dark': '#000000',
    '--theme-accent': '#00FFFF', // Cyan
    '--theme-secondary': '#FF00FF', // Magenta
    '--theme-text-light': '#FFFFFF',
    '--theme-text-dark': '#FFFFFF',
    '--font-display': "'Orbitron', sans-serif",
    '--font-body': "'Roboto Mono', monospace",
    '--shadow-retro': '2px 2px 0px #00FFFF',
  },
  "Solaris Sunrise": {
    '--theme-bg-light': '#2d1950',
    '--theme-bg-dark': '#1a0b2e',
    '--theme-accent': '#ff00a0', // Hot Pink
    '--theme-secondary': '#00f2ea', // Teal
    '--theme-text-light': '#ffffff',
    '--theme-text-dark': '#ffffff',
    '--font-display': "'Orbitron', sans-serif",
    '--font-body': "'Roboto Mono', monospace",
    '--shadow-retro': '2px 2px 0px #ff00a0',
  },
  "Film Noir": {
    '--theme-bg-light': '#e0e0e0',
    '--theme-bg-dark': '#121212',
    '--theme-accent': '#8B0000', // Deep Red
    '--theme-secondary': '#5A5A5A', // Gray
    '--theme-text-light': '#e0e0e0',
    '--theme-text-dark': '#121212',
    '--font-display': "'Playfair Display', serif",
    '--font-body': "'Lora', serif",
    '--shadow-retro': '3px 3px 0px #121212',
  },
};

export type ThemeName = keyof typeof themes;