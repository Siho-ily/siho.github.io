/**
 * 포스트 카드 컴포넌트
 *
 * 홈 페이지의 포스트 목록에서 각 포스트를 카드 형태로 표시합니다.
 * 썸네일, 제목, 요약, 태그 등을 보여줍니다.
 */

import type { PostMeta } from '@/types/post';
// Next.js의 최적화된 이미지 컴포넌트
// 자동으로 이미지를 최적화하고, lazy loading을 제공
import Image from 'next/image';

// Props 타입 정의
// Props: 부모 컴포넌트에서 전달받는 데이터
type PostCardProps = {
    post: PostMeta; // 포스트 메타데이터
};

/**
 * 포스트 카드 UI 렌더링
 *
 * @param post - 표시할 포스트의 메타데이터
 */
export function PostCard({ post }: PostCardProps) {
    return (
        // <article>: 독립적인 콘텐츠를 나타내는 HTML5 시맨틱 태그
        // className: Tailwind CSS 스타일 클래스들
        <article className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition p-4">
            {/* 포스트 상세 페이지로 이동하는 링크 */}
            <a href={`/posts/${post.id}`} className="flex gap-3">
                {/* 썸네일 이미지 (있을 때만 표시) */}
                {/* &&: 왼쪽이 true일 때만 오른쪽 렌더링 */}
                {post.thumbnailUrl && (
                    <div className="w-20 h-20 rounded-md overflow-hidden bg-gray-200 flex-shrink-0">
                        {/* Next.js Image: 자동 최적화, lazy loading */}
                        <Image
                            src={post.thumbnailUrl}
                            alt="thumbnail"
                            width={80}
                            height={80}
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                {/* 포스트 정보 영역 */}
                <div className="flex-1 flex flex-col gap-1">
                    {/* 날짜와 카테고리 */}
                    <div className="text-xs text-gray-500 flex gap-2">
                        <span>
                            {/* 날짜를 YYYY-MM 형식으로 표시 */}
                            {post.year}-{String(post.month).padStart(2, '0')}
                        </span>
                        <span>{post.category}</span>
                    </div>

                    {/* 제목 */}
                    <h3 className="text-base font-semibold text-gray-900">{post.title}</h3>

                    {/* 요약 (최대 2줄) */}
                    {/* line-clamp-2: 2줄 넘으면 ... 표시 */}
                    <p className="text-sm text-gray-600 line-clamp-2">{post.summary}</p>

                    {/* 태그 목록 */}
                    <div className="flex flex-wrap gap-1 mt-1">
                        {/* map: 배열의 각 요소를 JSX로 변환 */}
                        {/* key: React가 각 요소를 구분하기 위한 고유 식별자 */}
                        {post.tags.map(tag => (
                            <span
                                key={tag}
                                className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </a>
        </article>
    );
}
