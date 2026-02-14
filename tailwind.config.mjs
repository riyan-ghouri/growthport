/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-dark-teal': "#0F4D4D",
        'background-cream': "#ffffff",
        'medium-teal': "#1E6F6F",
        'light-teal': "#7AB4B4",
        'warning-yellow': "#E4CE85",
        'text-dark-charcoal': "#152E2E",
        'hover': "RGB(30 113 113)",
      },
    },
  },
  plugins: [],
};
