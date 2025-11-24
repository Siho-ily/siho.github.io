/**
 * 홈 페이지 (서버 컴포넌트)
 *
 * Next.js 13+ App Router의 메인 페이지입니다.
 * 이 컴포넌트는 서버에서 실행되어 포스트 데이터를 읽은 후
 * 클라이언트 컴포넌트로 전달합니다.
 *
 * 서버 컴포넌트란?
 * - 서버에서만 실행되는 컴포넌트
 * - 파일 시스템 접근 가능 (fs 모듈 사용 가능)
 * - 번들 크기가 작음 (클라이언트로 전송 안 됨)
 * - useState, useEffect 같은 React Hook 사용 불가
 */

import { getAllPostsMeta } from '@/lib/posts';
import HomePageClient from './home-client';

/**
 * 홈 페이지 렌더링
 *
 * 1. 서버에서 모든 포스트 읽기
 * 2. 클라이언트 컴포넌트로 데이터 전달
 */
export default function HomePage() {
    // 서버에서 파일 시스템을 읽어 포스트 메타데이터 가져오기
    const posts = getAllPostsMeta();

    // 클라이언트 컴포넌트에 데이터 전달
    // HomePageClient는 'use client'가 있어서 브라우저에서 인터랙티브하게 동작
    return <HomePageClient posts={posts} />;
}
