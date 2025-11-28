/**
 * 검색 & 정렬 도구 모음 컴포넌트
 *
 * 정렬 순서 선택 드롭다운과 검색 입력창을 표시합니다.
 */

import type { SortOrder } from '@/hooks/usePostFilter';

// Props 타입 정의
type SearchToolbarProps = {
    search: string; // 현재 검색어
    onSearchChange: (search: string) => void; // 검색어 변경 콜백
    sortOrder: SortOrder; // 현재 정렬 순서
    onSortOrderChange: (order: SortOrder) => void; // 정렬 순서 변경 콜백
};

/**
 * 검색 툴바 UI 렌더링
 *
 * @param search - 현재 검색어
 * @param onSearchChange - 검색어 변경 시 호출될 함수
 * @param sortOrder - 현재 정렬 순서
 * @param onSortOrderChange - 정렬 순서 변경 시 호출될 함수
 */
export function SearchToolbar({
    search,
    onSearchChange,
    sortOrder,
    onSortOrderChange
}: SearchToolbarProps) {
    return (
        // flex-wrap: 화면이 좁으면 줄바꿈
        // justify-between: 양쪽 끝에 배치
        <section className="flex items-center justify-between mb-4 gap-3 flex-wrap">
            {/* 정렬 드롭다운 */}
            <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-700 dark:text-gray-300">정렬</span>
                {/* <select>: HTML 드롭다운 */}
                <select
                    className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 dark:focus:ring-gray-500"
                    value={sortOrder}
                    // onChange: 값이 변경될 때마다 호출
                    // e.target.value: 선택된 <option>의 value
                    // as SortOrder: TypeScript 타입 단언 (타입 변환)
                    onChange={e => onSortOrderChange(e.target.value as SortOrder)}>
                    <option value="latest">최신순</option>
                    <option value="oldest">오래된 순</option>
                </select>
            </div>

            {/* 검색 입력창 */}
            <input
                type="search" // HTML5 검색 입력 타입 (x 버튼 자동 제공)
                placeholder="제목, 태그 검색..."
                className="border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-400 px-3 py-1 rounded-lg text-sm w-48 focus:outline-none focus:ring-2 focus:ring-sky-400 dark:focus:ring-gray-500"
                value={search}
                // 입력값이 변경될 때마다 상태 업데이트
                onChange={e => onSearchChange(e.target.value)}
            />
        </section>
    );
}
