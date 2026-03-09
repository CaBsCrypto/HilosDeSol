import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: '#ECCBA1',
        terracota: '#C84C3F',
        verde: '#5A9C96',
        'off-white': '#F5F5DC',
        carbon: '#363636',
      },
      fontFamily: {
        lora: ['var(--font-lora)', 'serif'],
        sans: ['var(--font-open-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
