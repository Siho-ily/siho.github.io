/**
 * RecentPostCard 컴포넌트
 *
 * Recent Posts 섹션에서 사용되는 포스트 카드입니다.
 */

import type { PostMeta } from '@/types/post';
import Link from 'next/link';
import { SkillTag } from '@/components/ui';

type RecentPostCardProps = {
    post: PostMeta;
};

export function RecentPostCard({ post }: RecentPostCardProps) {
    return (
        <Link
            href={`/blog/${post.id}`}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md hover:border-sky-400 dark:hover:border-gray-600 block">
            <div className="flex items-start justify-between mb-3">
                <SkillTag size="sm">{post.category}</SkillTag>
                <span className="text-xs text-gray-400 dark:text-gray-500">{post.date}</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2 line-clamp-2">
                {post.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3">{post.summary}</p>
        </Link>
    );
}
