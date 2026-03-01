/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                lime: {
                    50: "#F7FCDE", 100: "#EFF8BE", 200: "#DFF27E", 300: "#CFEC3E", 400: "#C8E640",
                    500: "#BFDF2A", 600: "#A8C620", 700: "#87A018", 800: "#637910", 900: "#3F520A",
                    950: "#202A05"
                },
                purple: {
                    50: "#F5F0FF", 100: "#EDE0FF", 200: "#D9BFFF", 300: "#C39BFF", 400: "#AB73FF",
                    500: "#9254EA", 600: "#7C3AED", 700: "#6528D0", 800: "#4E1FAD", 900: "#361882",
                    950: "#1E0F4F"
                },
                neutral: {
                    0: "#FFFFFF", 50: "#F9FAFB", 100: "#F3F4F6", 150: "#EEEFF2", 200: "#E5E7EB",
                    300: "#D1D5DB", 400: "#9CA3AF", 500: "#6B7280", 600: "#4B5563", 700: "#374151",
                    800: "#1F2937", 900: "#111827", 950: "#0A0F1A"
                },
                brand: {
                    primary: "#BFDF2A", // lime-500
                    hover: "#A8C620", // lime-600
                    active: "#87A018", // lime-700
                    subtle: "#EFF8BE" // lime-100
                },
                accent: {
                    primary: "#7C3AED", // purple-600
                    hover: "#6528D0", // purple-700
                    subtle: "#EDE0FF" // purple-100
                },
                feedback: {
                    success: "#22C55E",
                    successSubtle: "#DCFCE7",
                    error: "#EF4444",
                    errorSubtle: "#FEE2E2",
                    warning: "#F59E0B",
                    warningSubtle: "#FEF3C7",
                    info: "#3B82F6",
                    infoSubtle: "#DBEAFE"
                }
            },
            fontFamily: {
                sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                serif: ['"Lora"', 'Georgia', 'serif'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
            },
            boxShadow: {
                'xs': '0 1px 2px rgba(0,0,0,0.05)',
                'sm': '0 2px 8px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)',
                'md': '0 4px 16px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04)',
                'lg': '0 8px 24px rgba(0,0,0,0.10), 0 4px 8px rgba(0,0,0,0.06)',
                'xl': '0 16px 40px rgba(0,0,0,0.12), 0 6px 12px rgba(0,0,0,0.06)',
                'focus': '0 0 0 3px rgba(124, 58, 237, 0.25)',
                'brand': '0 4px 20px rgba(191, 223, 42, 0.40)'
            },
            borderRadius: {
                'xs': '2px',
                'sm': '4px',
                'md': '8px',
                'lg': '12px',
                'xl': '16px',
                '2xl': '20px',
                '3xl': '24px'
            }
        },
    },
    plugins: [],
}
