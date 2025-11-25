/**
 * 네비게이션 바 컴포넌트
 *
 * 포트폴리오의 메인 메뉴를 표시합니다.
 * About, Projects, Posts, Contact 섹션으로 스크롤 이동합니다.
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/hooks/useTheme';

/**
 * 네비게이션 메뉴 렌더링
 */
export function Navigation() {
    const pathname = usePathname();
    const { theme, toggleTheme, mounted } = useTheme();

    // 메인 페이지의 섹션 메뉴 (앵커 링크)
    const sectionItems = [
        { href: '#about', label: 'About' },
        { href: '#projects', label: 'Projects' }
    ];

    // 부드러운 스크롤 함수
    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        // 메인 페이지가 아니면 앵커 동작 허용 (페이지 이동)
        if (pathname !== '/') return;

        e.preventDefault();
        const targetId = href.replace('#', '');
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* 로고/이름 */}
                    <Link
                        href="/"
                        className="text-xl font-bold text-gray-900 dark:text-gray-100 hover:text-sky-600 dark:hover:text-gray-300">
                        Siho-ily :D
                    </Link>

                    {/* 메뉴 항목들 */}
                    <div className="flex items-center gap-8">
                        {/* Home 링크 */}
                        <Link
                            href="/"
                            className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-sky-600 dark:hover:text-gray-100">
                            Home
                        </Link>

                        {/* 메인 페이지 섹션들 */}
                        {sectionItems.map(item => (
                            <a
                                key={item.href}
                                href={pathname === '/' ? item.href : `/${item.href}`}
                                onClick={e => scrollToSection(e, item.href)}
                                className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-sky-600 dark:hover:text-gray-100">
                                {item.label}
                            </a>
                        ))}

                        {/* Posts 페이지 링크 */}
                        <Link
                            href="/posts"
                            className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-sky-600 dark:hover:text-gray-100">
                            Posts
                        </Link>

                        {/* 테마 토글 버튼 */}
                        {mounted && (
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
                                aria-label="테마 변경">
                                {theme === 'dark' ? (
                                    // 라이트 모드 아이콘 (태양)
                                    <svg
                                        className="w-5 h-5 text-yellow-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                                        />
                                    </svg>
                                ) : (
                                    // 다크 모드 아이콘 (달)
                                    <svg
                                        className="w-5 h-5 text-gray-300"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                                        />
                                    </svg>
                                )}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
