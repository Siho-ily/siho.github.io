/**
 * HeroSection 컴포넌트
 *
 * 메인 페이지 상단의 히어로 섹션입니다.
 */

export function HeroSection() {
    return (
        <section
            id="header-content"
            className="min-h-[calc(100vh-4rem)] mb-24 bg-white dark:bg-gray-900 shadow-sm flex items-center justify-center scroll-mt-16">
            {/* 소개 텍스트 */}
            <div className="text-center">
                <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    콘텐츠 헤더
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">작은 텍스트</p>
            </div>

            {/* 사이드 이미지 */}
            <div></div>
        </section>
    );
}
