/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // HRMS Theme Colors
        'header-purple-dark': '#581c87',   // Dark purple for header gradient (2 shades darker)
        'header-purple-light': '#7c3aed',  // Light purple for header gradient (2 shades darker)
        'nav-purple': '#6b21a8',           // Purple for navigation (2 shades darker)
        'primary-blue': '#3b82f6',        // Primary blue for buttons
        'status-green': '#10b981',        // Green for active status
        'status-red': '#ef4444',          // Red for inactive/closed
        'status-amber': '#f59e0b',        // Amber for in progress
        'status-blue': '#3b82f6',        // Blue for resolved
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

