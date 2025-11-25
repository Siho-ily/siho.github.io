/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class', // 클래스 기반 다크 모드 활성화
    content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
    theme: {
        extend: {}
    },
    plugins: [require('@tailwindcss/typography')]
};
