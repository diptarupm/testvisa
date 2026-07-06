import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#161B1F",
        paper: "#FAF8F4",
        turkeyRed: "#B22234",
        stamp: "#1E4D3A",
        line: "#E6E1D6",
      },
    },
  },
  plugins: [],
};

export default config;
