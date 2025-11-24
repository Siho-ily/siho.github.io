/**
 * 홈 페이지 클라이언트 컴포넌트
 *
 * 사용자 인터랙션을 처리하는 클라이언트 컴포넌트입니다.
 * 검색, 필터링, 정렬 등의 기능을 제공합니다.
 *
 * 클라이언트 컴포넌트란?
 * - 브라우저에서 실행되는 컴포넌트
 * - useState, useEffect 등 React Hook 사용 가능
 * - 사용자 이벤트 처리 가능 (클릭, 입력 등)
 * - 'use client' 지시어 필수
 */

// 'use client': 이 파일이 클라이언트 컴포넌트임을 표시
'use client';

import type { PostMeta } from '@/types/post';
import { usePostFilter } from '@/hooks/usePostFilter';
import { BlogHeader } from '@/components/BlogHeader';
import { SearchToolbar } from '@/components/SearchToolbar';
import { CategoryFilter } from '@/components/CategoryFilter';
import { PostList } from '@/components/PostList';

// Props 타입 정의
type HomePageProps = {
    posts: PostMeta[]; // 서버 컴포넌트에서 전달받은 포스트 데이터
};

/**
 * 홈 페이지 UI 렌더링 및 인터랙션 처리
 *
 * @param posts - 서버에서 읽어온 전체 포스트 목록
 */
export default function HomePageClient({ posts }: HomePageProps) {
    // usePostFilter 훅으로 필터링/검색/정렬 로직 처리
    // 구조 분해 할당: 객체에서 필요한 값들을 꺼내옴
    const {
        search, // 현재 검색어
        setSearch, // 검색어 변경 함수
        category, // 선택된 카테고리
        setCategory, // 카테고리 변경 함수
        sortOrder, // 정렬 순서
        setSortOrder, // 정렬 순서 변경 함수
        categories, // 전체 카테고리 목록
        filteredPosts // 필터링/정렬된 최종 포스트
    } = usePostFilter(posts);

    return (
        // <main>: 페이지의 주요 콘텐츠 영역
        // max-w-4xl: 최대 너비 제한 (가독성 향상)
        // mx-auto: 수평 중앙 정렬
        <main className="max-w-4xl mx-auto px-4 py-10">
            {/* 블로그 헤더 (제목, 설명) */}
            <BlogHeader />

            {/* 검색 & 정렬 툴바 */}
            <SearchToolbar
                search={search}
                onSearchChange={setSearch}
                sortOrder={sortOrder}
                onSortOrderChange={setSortOrder}
            />

            {/* 카테고리 필터 버튼들 */}
            <CategoryFilter
                categories={categories}
                category={category}
                onCategoryChange={setCategory}
            />

            {/* 포스트 목록 */}
            <section>
                <h2 className="text-lg font-semibold text-gray-900 mb-3">포스트 목록</h2>
                {/* 필터링/정렬된 포스트를 그리드로 표시 */}
                <PostList posts={filteredPosts} />
            </section>
        </main>
    );
}
