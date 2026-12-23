/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{ts,tsx}', './{components,pages}/**/*.{ts,tsx}'],
  theme: { extend: {
        colors: {
          'primary': '#1E40AF',
          'secondary': '#1D4ED8',
          'accent': '#3B82F6',
          'background': '#F3F4F6',
          'sidebar': '#111827',
          'sidebar-accent': '#1F2937',
          'text-main': '#1F2937',
          'text-light': '#F9FAFB',
          'text-muted': '#6B7280',
        },
      } },
};
