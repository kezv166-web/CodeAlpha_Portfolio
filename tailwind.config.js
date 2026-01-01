/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    light: '#3b82f6',
                    dark: '#60a5fa',
                },
                background: {
                    light: '#ffffff',
                    dark: '#0f172a',
                },
                surface: {
                    light: '#f8fafc',
                    dark: '#1e293b',
                },
                text: {
                    light: '#0f172a',
                    dark: '#f1f5f9',
                },
                muted: {
                    light: '#64748b',
                    dark: '#94a3b8',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
