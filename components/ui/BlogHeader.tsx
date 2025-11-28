/**
 * 블로그 헤더 컴포넌트
 *
 * 홈 페이지 상단의 블로그 제목과 설명을 표시합니다.
 */

/**
 * 블로그 헤더 UI 렌더링
 *
 * Props 없음 - 정적 콘텐츠만 표시
 */
export function BlogHeader() {
    return (
        <section className="mb-8">
            {/* 카드 스타일의 헤더 박스 */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm px-6 py-5">
                {/* 블로그 제목 */}
                {/* &apos;: HTML 엔티티로 작은따숴표(') 표현 (보안상 권장) */}
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                    Siho&apos;s Blog
                </h1>

                {/* 블로그 설명 */}
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Git에 Markdown을 커밋하면 자동으로 업데이트되는 개인 블로그
                </p>
            </div>
        </section>
    );
}
