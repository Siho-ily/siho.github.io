// React Hook 관련 함수들
// useState: 상태 관리 (값이 변하면 화면도 자동으로 업데이트)
// useMemo: 계산 결과 캐싱 (성능 최적화용)
import { useMemo, useState } from 'react';
import type { PostMeta } from '@/types/post';

// 정렬 순서 타입 정의
// "latest": 최신순, "oldest": 오래된순
export type SortOrder = 'latest' | 'oldest';

/**
 * 포스트 배열에서 모든 카테고리 추출
 *
 * 모든 포스트의 카테고리를 수집하여 중복 제거 후 정렬합니다.
 * 맨 앞에 "all" (전체보기)을 추가합니다.
 *
 * @param posts - 포스트 메타데이터 배열
 * @returns ["all", "dev", "life", ...] 형태의 카테고리 배열
 */
export function extractCategories(posts: PostMeta[]): string[] {
    // Set: 중복을 자동으로 제거하는 자료구조
    // map으로 카테고리만 추출 → Set으로 중복 제거
    const categories = new Set(posts.map(post => post.category));

    // ['all', ...나머지] 형태로 반환
    // ...는 스프레드 연산자 (배열을 펼침)
    return ['all', ...Array.from(categories).sort()];
}

/**
 * 선택된 카테고리로 포스트 필터링
 *
 * @param posts - 전체 포스트 배열
 * @param category - 선택된 카테고리 ("all"이면 전체)
 * @returns 필터링된 포스트 배열
 */
function filterByCategory(posts: PostMeta[], category: string): PostMeta[] {
    // 삼항 연산자: 조건 ? 참일때값 : 거짓일때값
    // "all"이면 전체, 아니면 해당 카테고리만 필터링
    return category === 'all' ? posts : posts.filter(p => p.category === category);
}

/**
 * 검색어로 포스트 필터링
 *
 * 제목과 태그에서 검색어를 찾습니다.
 * 대소문자 구분 없이 검색합니다.
 *
 * @param posts - 전체 포스트 배열
 * @param searchQuery - 검색어
 * @returns 검색어가 포함된 포스트만 남긴 배열
 */
function filterBySearch(posts: PostMeta[], searchQuery: string): PostMeta[] {
    // 검색어가 없으면 (공백만 있어도) 전체 반환
    if (!searchQuery.trim()) return posts;

    // 검색어를 소문자로 변환 (대소문자 구분 없이 검색)
    const query = searchQuery.toLowerCase();

    return posts.filter(
        post =>
            // 제목에 검색어가 있거나
            post.title.toLowerCase().includes(query) ||
            // 태그 중 하나라도 검색어가 포함되면
            // some: 배열에서 하나라도 조건을 만족하면 true
            post.tags.some(tag => tag.toLowerCase().includes(query))
    );
}

/**
 * 포스트를 날짜순으로 정렬
 *
 * @param posts - 정렬할 포스트 배열
 * @param order - "latest" (최신순) 또는 "oldest" (오래된순)
 * @returns 날짜순으로 정렬된 새로운 배열
 */
function sortByDate(posts: PostMeta[], order: SortOrder): PostMeta[] {
    // [...posts]: 원본 배열을 복사 (원본 변경 방지)
    return [...posts].sort((a, b) => {
        // Date 객체 생성 후 타임스탬프로 변환
        // getTime(): 1970년 1월 1일부터의 밀리초 (숫자가 클수록 최신)
        const dateA = new Date(a.year, a.month - 1).getTime();
        const dateB = new Date(b.year, b.month - 1).getTime();

        // 최신순: 큰 값이 앞으로 (dateB - dateA)
        // 오래된순: 작은 값이 앞으로 (dateA - dateB)
        return order === 'latest' ? dateB - dateA : dateA - dateB;
    });
}

/**
 * 포스트 필터링 및 정렬 커스텀 훅
 *
 * React Hook: 상태 관리와 비즈니스 로직을 재사용 가능하게 만든 함수
 * 이 훅은 포스트 필터링, 검색, 정렬 기능을 제공합니다.
 *
 * @param posts - 초기 포스트 배열 (서버에서 받아온 전체 포스트)
 * @returns 상태 값들과 setter 함수들, 필터링된 결과
 */
export function usePostFilter(posts: PostMeta[]) {
    // === 상태 관리 (useState) ===
    // useState: 값이 변경되면 컴포넌트가 다시 렌더링됨

    // 검색어 (기본값: 빈 문자열)
    const [search, setSearch] = useState('');

    // 선택된 카테고리 (기본값: "all")
    const [category, setCategory] = useState<string>('all');

    // 정렬 순서 (기본값: 최신순)
    const [sortOrder, setSortOrder] = useState<SortOrder>('latest');

    // === 계산 캐싱 (useMemo) ===
    // useMemo: 계산이 비싼 연산의 결과를 저장
    // 의존성 배열([posts])의 값이 변경될 때만 다시 계산

    // 카테고리 목록 추출 (포스트가 변경될 때만 다시 계산)
    const categories = useMemo(() => extractCategories(posts), [posts]);

    // 필터링 + 정렬된 최종 결과
    // category, search, sortOrder 중 하나라도 변경되면 다시 계산
    const filteredPosts = useMemo(() => {
        let result = posts;

        // 1단계: 카테고리 필터링
        result = filterByCategory(result, category);

        // 2단계: 검색어 필터링
        result = filterBySearch(result, search);

        // 3단계: 날짜순 정렬
        result = sortByDate(result, sortOrder);

        return result;
    }, [posts, category, search, sortOrder]);

    // === 반환 값 ===
    // 컴포넌트에서 사용할 값들과 함수들을 객체로 반환
    return {
        search, // 현재 검색어
        setSearch, // 검색어 변경 함수
        category, // 현재 선택된 카테고리
        setCategory, // 카테고리 변경 함수
        sortOrder, // 현재 정렬 순서
        setSortOrder, // 정렬 순서 변경 함수
        categories, // 추출된 카테고리 목록
        filteredPosts // 필터링 + 정렬된 최종 결과
    };
}
