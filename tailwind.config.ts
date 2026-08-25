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
        background: "#050505",
        foreground: "#FFFFFF",
        primary: {
          DEFAULT: "#FF6B2B",
          hover: "#FF8248",
          dark: "#E05314",
          light: "#FFF0E8",
        },
        navy: {
          DEFAULT: "#002B49",
          dark: "#001B2E",
          light: "#0A3D62",
        },
        surface: {
          DEFAULT: "#0D0D11",
          card: "#121218",
          border: "rgba(255, 255, 255, 0.08)",
        },
        accent: {
          amber: "#F59E0B",
          emerald: "#10B981",
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        heading: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
      },
      boxShadow: {
        'glow-primary': '0 0 40px -10px rgba(255, 107, 43, 0.4)',
        'glow-orange': '0 8px 30px rgba(255, 107, 43, 0.25)',
        'card-glass': '0 20px 40px -15px rgba(0, 0, 0, 0.7)',
      },
      borderRadius: {
        'premium': '2rem',
        'super': '3rem',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      },
      animation: {
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'float': 'float 5s ease-in-out infinite',
      }
    },
  },
  plugins: [],
};
export default config;
