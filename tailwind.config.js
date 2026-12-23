/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#5B3FE4",
        accent: "#10B981",
        violetGlow: "#7C5CFF",
        violetSoft: "#EEEBFF",
        darkBg: "#0F172A",
        darkSurface: "#1E293B",
        lightBg: "#F6F7FB"
      },
      boxShadow: {
        premium:
          "0 24px 60px rgba(15,23,42,0.06), 0 2px 6px rgba(15,23,42,0.03)",
        lift: "0 32px 72px rgba(91,63,228,0.14)"
      },
      borderRadius: {
        xl2: "1.5rem",
        card: "2rem"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        hand: ["var(--font-hand)", "cursive"]
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" }
        },
        "shimmer-bg": {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" }
        },
        orbitSpin: {
          to: { transform: "rotate(360deg)" }
        },
        orbitSpinRev: {
          to: { transform: "rotate(-360deg)" }
        }
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        shimmer: "shimmer 10s ease-in-out infinite",
        "shimmer-bg": "shimmer-bg 12s ease-in-out infinite alternate"
      }
    }
  },
  plugins: []
};
