/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // Đúng 3 breakpoint: <640 (mobile) · 640-1024 (tablet) · >1024 (desktop)
    screens: {
      tablet: '640px',
      desktop: '1025px',
    },
    extend: {
      colors: {
        // C = 1 -> Emerald #059669. Bản đậm hơn dùng cho chữ/nút để đạt tương phản AA.
        brand: {
          DEFAULT: '#059669',
          dark: '#047857',
          darker: '#065f46',
          light: '#d1fae5',
        },
      },
    },
  },
  plugins: [],
}
