import type { Config } from "tailwindcss";

// Mintaera brand palette — taken from the Mintaera banner.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { "2xl": "1280px" } },
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0E9C8E", // primary teal ("era" + tallest bar)
          50: "#EEF9F7",
          100: "#DFF3F0",
          200: "#B5E3DC",
          300: "#7FCFC4",
          400: "#4DB8AA",
          500: "#0E9C8E",
          600: "#0B8478",
          700: "#096A61",
        },
        ink: {
          DEFAULT: "#1C1C1C", // charcoal ("Minta")
          900: "#0B2420", // deep teal-black for dark sections
          800: "#0F2E29",
          700: "#14403A",
        },
        paper: "#FAFCFB",
        line: "#E6ECEA",
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "-apple-system", "sans-serif"],
        logo: ["Montserrat", "Poppins", "sans-serif"],
        num: ["\"Mona Sans Variable\"", "Poppins", "sans-serif"],
      },
      borderRadius: { xl: "0.75rem", "2xl": "1rem" },
      keyframes: {
        grow: { "0%": { transform: "scaleY(0)" }, "100%": { transform: "scaleY(1)" } },
        pop: { "0%": { opacity: "0", transform: "translateY(10px) scale(.6)" }, "100%": { opacity: "1", transform: "translateY(0) scale(1)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
      },
      animation: {
        grow: "grow 1s cubic-bezier(.2,.8,.2,1) both",
        pop: "pop .6s cubic-bezier(.2,.8,.2,1) both",
        float: "float 3s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
