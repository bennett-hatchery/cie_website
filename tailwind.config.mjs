import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        './index.html',
        './resources/js/**/*.tsx',
        './resources/js/**/*.ts',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', ...defaultTheme.fontFamily.sans],
                serif: ['Fraunces', ...defaultTheme.fontFamily.serif],
            },
            colors: {
                'red-650': '#cd1e24',
                'red-655': '#b91c1c',
                'red-750': '#a81a1a',
                'red-755': '#991515',
                'red-850': '#7a0f0f',
                'slate-350': '#b2c1d3',
                'slate-450': '#7a8fa6',
                'slate-550': '#5c6f84',
                'slate-555': '#526477',
                'slate-650': '#44566c',
                'slate-850': '#0f172a',
                'blue-750': '#1d3f8a',
            },
        },
    },

    plugins: [forms],
};
