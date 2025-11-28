/**
 * 포스트 목록 페이지 (서버 컴포넌트)
 *
 * 블로그 포스트 목록을 보여주는 페이지입니다.
 * 이전의 홈 페이지 기능이 여기로 이동했습니다.
 */

import { getAllPostsMeta } from '@/lib/posts';
import PostsClient from './PostsClient';

/**
 * 포스트 목록 페이지 렌더링
 *
 * 1. 서버에서 모든 포스트 읽기
 * 2. 클라이언트 컴포넌트로 데이터 전달
 */
export default function PostsPage() {
    // 서버에서 파일 시스템을 읽어 포스트 메타데이터 가져오기
    const posts = getAllPostsMeta();

    // 클라이언트 컴포넌트에 데이터 전달
    return <PostsClient posts={posts} />;
}
