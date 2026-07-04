import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        'baby-pink': '#FADDE1',
        'blush-rose': '#F4B8C4',
        'cream': '#FFF8F3',
        'deep-rose': '#D4738A',
        'sage-green': '#B8C9A8',
      },
      fontFamily: {
        cursive: ['var(--font-cursive)', 'cursive', 'serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
      boxShadow: {
        'pink-glow': '0 10px 25px -5px rgba(244, 184, 196, 0.3), 0 8px 10px -6px rgba(244, 184, 196, 0.3)',
        'rose-glow': '0 10px 20px -3px rgba(212, 115, 138, 0.2), 0 4px 6px -4px rgba(212, 115, 138, 0.2)',
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '24px',
      }
    },
  },
  plugins: [],
};
export default config;
