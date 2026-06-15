import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#121416",
        graphite: "#2a2f35",
        mist: "#edf2f3",
        crompton: "#00a6a6",
        current: "#f0633a",
      },
      boxShadow: {
        panel: "0 18px 60px rgba(12, 20, 28, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
