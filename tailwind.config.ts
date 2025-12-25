import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      fontFamily: {
        playfair: ["var(--font-playfair)"],
        archivo: ["var(--font-archivo)"],
      },
    },
  },
  plugins: [],
};

export default config;
