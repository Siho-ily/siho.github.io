/**
 * 카테고리 필터 컴포넌트
 *
 * 카테고리 버튼들을 표시하고, 클릭하면 필터링합니다.
 */

// Props 타입 정의
type CategoryFilterProps = {
    categories: string[]; // 전체 카테고리 목록
    category: string; // 현재 선택된 카테고리
    onCategoryChange: (category: string) => void; // 카테고리 변경 콜백 함수
};

/**
 * 카테고리 이름을 한글로 표시
 *
 * @param category - 카테고리 영문 이름
 * @returns 한글 레이블
 */
function getCategoryLabel(category: string): string {
    // "all"은 "전체"로 표시, 나머지는 그대로
    if (category === 'all') return '전체';
    return category;
}

/**
 * 카테고리 필터 UI 렌더링
 *
 * @param categories - 전체 카테고리 목록
 * @param category - 현재 선택된 카테고리
 * @param onCategoryChange - 카테고리 변경 시 호출될 함수
 */
export function CategoryFilter({ categories, category, onCategoryChange }: CategoryFilterProps) {
    return (
        // <section>: 의미 있는 콘텐츠 그룹
        <section className="mb-6 flex flex-wrap gap-2">
            {/* 각 카테고리를 버튼으로 렌더링 */}
            {categories.map(cat => {
                // 현재 이 카테고리가 선택되었는지 확인
                const isActive = category === cat;
                return (
                    <button
                        key={cat}
                        type="button"
                        // 클릭 시 카테고리 변경 함수 호출
                        onClick={() => onCategoryChange(cat)}
                        // 조건부 스타일: 선택된 버튼은 밝은 회색, 나머지는 어두운 회색
                        // 템플릿 리터럴(`)과 삼항 연산자 사용
                        className={`px-3 py-1 rounded-full border text-sm ${
                            isActive
                                ? 'bg-sky-500 dark:bg-gray-600 text-white dark:text-gray-100 border-sky-500 dark:border-gray-600' // 선택됨
                                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700' // 선택 안됨
                        }`}>
                        {/* 카테고리 레이블 표시 */}
                        {getCategoryLabel(cat)}
                    </button>
                );
            })}
        </section>
    );
}
