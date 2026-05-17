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
        terracotta: "#7A4432",
        "wood-brown": "#3B2A24",
        beige: "#E9D8C5",
        cream: "#F4EBDD",
        gold: "#B58B55",
        olive: "#6F7A52",
        "dark-brown": "#1E1410",
      },
    },
  },
  plugins: [],
};
export default config;
