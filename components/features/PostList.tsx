/**
 * 포스트 목록 컴포넌트
 *
 * 여러 개의 PostCard를 그리드 레이아웃으로 표시합니다.
 * 포스트가 없으면 안내 메시지를 보여줍니다.
 */

import type { PostMeta } from '@/types/post';
import { PostCard } from '@/components/features';

// Props 타입 정의
type PostListProps = {
    posts: PostMeta[]; // 표시할 포스트 배열
};

/**
 * 포스트 목록 UI 렌더링
 *
 * @param posts - 표시할 포스트 메타데이터 배열
 */
export function PostList({ posts }: PostListProps) {
    // 포스트가 없으면 안내 메시지 표시
    if (posts.length === 0) {
        return <p className="text-sm text-gray-500">아직 작성된 포스트가 없습니다.</p>;
    }

    return (
        // CSS Grid 레이아웃
        // grid-cols-1: 모바일에서는 1열
        // md:grid-cols-2: 중간 화면 이상에서는 2열
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 각 포스트를 PostCard 컴포넌트로 렌더링 */}
            {/* key: React가 각 요소를 구분하기 위한 고유 식별자 (필수) */}
            {posts.map(post => (
                <PostCard key={post.id} post={post} />
            ))}
        </div>
    );
}
