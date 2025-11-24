/**
 * 포스트 헤더 컴포넌트
 *
 * 포스트 상세 페이지의 상단 부분입니다.
 * 날짜, 카테고리, 제목, 요약, 태그를 표시합니다.
 */

import type { Post } from '@/types/post';

// Props 타입 정의
type PostHeaderProps = {
    post: Post; // 표시할 포스트 전체 데이터
};

/**
 * 포스트 헤더 UI 렌더링
 *
 * @param post - 포스트 데이터 (메타데이터 + 본문)
 */
export function PostHeader({ post }: PostHeaderProps) {
    return (
        // <header>: 페이지나 섹션의 머리말 영역
        <header className="mb-8">
            {/* 날짜와 카테고리 */}
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                <span>
                    {/* YYYY-MM 형식 */}
                    {post.year}-{String(post.month).padStart(2, '0')}
                </span>
                <span>·</span> {/* 구분자 */}
                <span>{post.category}</span>
            </div>

            {/* 제목 (큰 볼드체) */}
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>

            {/* 요약문 */}
            <p className="text-lg text-gray-600">{post.summary}</p>

            {/* 태그 목록 */}
            <div className="flex flex-wrap gap-2 mt-3">
                {post.tags.map(tag => (
                    <span
                        key={tag}
                        className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full">
                        {tag}
                    </span>
                ))}
            </div>
        </header>
    );
}
