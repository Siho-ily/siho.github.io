/**
 * 포스트 상세 페이지 (동적 라우트)
 *
 * Next.js의 동적 라우팅을 사용하는 페이지입니다.
 * URL: /posts/[id] (예: /posts/my-first-post)
 *
 * SSG (Static Site Generation):
 * - 빌드 타임에 모든 포스트 페이지를 미리 생성
 * - generateStaticParams로 생성할 페이지 목록 제공
 * - 매우 빠른 로딩 속도
 */

import { getPostById, getAllPostIds } from '@/lib/posts';
// MDXRemote: 마크다운을 React 컴포넌트로 렌더링
import { MDXRemote } from 'next-mdx-remote/rsc';
// notFound: 404 페이지로 리다이렉트
import { notFound } from 'next/navigation';
import { PostHeader } from '@/components/PostHeader';
import { PostThumbnail } from '@/components/PostThumbnail';
import { processMarkdownPaths } from '@/lib/pathProcessor';
// Next.js의 최적화된 링크 컴포넌트
import Link from 'next/link';

// Props 타입 정의
type PostPageProps = {
    params: Promise<{
        id: string; // URL의 [id] 부분
    }>;
};

/**
 * 정적 페이지 생성 (SSG)
 *
 * Next.js에게 "이 ID들로 페이지를 미리 만들어줘"라고 알려주는 함수입니다.
 * 빌드 시 호출되어 모든 포스트 페이지를 사전 생성합니다.
 *
 * @returns 생성할 페이지의 파라미터 배열
 *
 * @example
 * 반환값: [{ id: "post1" }, { id: "post2" }]
 * → /posts/post1, /posts/post2 페이지 생성
 */
export async function generateStaticParams() {
    // 모든 포스트 ID 가져오기
    const ids = getAllPostIds();

    // 각 ID를 { id: "..." } 형태의 객체로 변환
    // Next.js가 이 형태를 기대함
    return ids.map((id: string) => ({ id }));
}

/**
 * 포스트 페이지 렌더링
 *
 * 1. URL에서 포스트 ID 추출
 * 2. 해당 포스트 데이터 읽기
 * 3. 마크다운 경로 변환
 * 4. 본문 렌더링
 *
 * @param params - URL 파라미터 ({ id: "post-id" })
 */
export default async function PostPage({ params }: PostPageProps) {
    // params는 Promise이므로 await 필요
    const { id } = await params;

    // 파일 시스템에서 포스트 읽기
    const post = getPostById(id);

    // 포스트가 없으면 404 페이지로
    if (!post) {
        notFound();
    }

    // 마크다운 본문의 이미지/파일 경로를 API 경로로 변환
    // ./image.png → /api/posts-media/2025-11/my-post/image.png
    const processedContent = processMarkdownPaths(post.content, post.year, post.month, id);

    return (
        // 본문은 좁은 너비로 (가독성 향상)
        <main className="max-w-3xl mx-auto px-4 py-10">
            {/* 포스트 헤더 (제목, 날짜, 카테고리, 태그) */}
            <PostHeader post={post} />

            {/* 썸네일 이미지 (있을 때만 표시) */}
            {post.thumbnailUrl && <PostThumbnail src={post.thumbnailUrl} alt={post.title} />}

            {/* 본문 */}
            {/* prose: Tailwind Typography 플러그인 스타일 */}
            {/* 마크다운을 예쁘게 보이게 하는 CSS */}
            <article className="prose prose-gray max-w-none post-content">
                {/* MDXRemote: 마크다운 → React 컴포넌트 변환 */}
                {/* 헤딩, 링크, 이미지 등을 자동으로 렌더링 */}
                <MDXRemote source={processedContent} />
            </article>

            {/* 하단 네비게이션 */}
            <footer className="mt-12 pt-8 border-t border-gray-300 dark:border-gray-700">
                {/* Link: Next.js의 클라이언트 사이드 라우팅 */}
                {/* 페이지 새로고침 없이 빠르게 이동 */}
                <Link
                    href="/"
                    className="inline-flex items-center text-sm text-sky-600 dark:text-gray-300 hover:text-sky-700 dark:hover:text-gray-100">
                    ← 목록으로 돌아가기
                </Link>
            </footer>
        </main>
    );
}
