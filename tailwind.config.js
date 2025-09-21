/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                'text-main': 'var(--color-text-main)',
                'bg-page': 'var(--color-bg-page)',
                'bg-element': 'var(--color-bg-element)',
                'brand': 'var(--color-brand)',
                'price': 'var(--color-price)',
                'bg-photo': 'var(--color-bg-photo)',
            },
        },
    },
    plugins: [],
};