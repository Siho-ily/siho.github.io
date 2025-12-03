import type { Metadata } from 'next';
import './globals.css';
import { Navigation } from '@/components/layout';

export const metadata: Metadata = {
    title: "Siho's Portfolio",
    description: 'Git + Markdown + Next.js로 만든 개인 블로그',
    icons: {
        icon: [
            {
                url: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">📝</text></svg>'
            }
        ]
    }
};

function getInitialTheme() {
    if (typeof window !== 'undefined' && window.localStorage) {
        const storedTheme = window.localStorage.getItem('theme');
        if (storedTheme === 'dark' || storedTheme === 'light') {
            return storedTheme;
        }
    }
    // 기본값: 시스템 테마에 따라 설정
    if (typeof window !== 'undefined' && window.matchMedia) {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    const initialTheme = getInitialTheme();

    return (
        <html lang="ko" className={initialTheme === 'dark' ? 'dark' : ''}>
            <body className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
                {/* 전역 네비게이션 */}
                <Navigation />
                {/* 전체 화면 높이 확보 */}
                <div className="min-h-screen">{children}</div>
                {/* 푸터 */}
                <footer className="bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-8 mt-16">
                    <div className="max-w-4xl mx-auto px-4 text-center text-gray-600 dark:text-gray-400 text-sm">
                        <p>© 2025 Siho. All rights reserved.</p>
                        {/* <p className="mt-2">Built with Next.js + Markdown</p> */}
                    </div>
                </footer>
            </body>
        </html>
    );
}
