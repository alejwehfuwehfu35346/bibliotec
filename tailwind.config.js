/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: { 
          light: '#3b82f6', 
          dark: '#60a5fa' 
        },
        background: { 
          light: '#ffffff', 
          dark: '#111827' 
        },
        text: { 
          light: '#1f2937', 
          dark: '#f9fafb' 
        },
      },
    },
  },
  plugins: [],
}