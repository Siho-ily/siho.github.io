/**
 * 메인 포트폴리오 페이지 (서버 컴포넌트)
 *
 * About, Projects, Contact 섹션을 보여주는 랜딩 페이지입니다.
 * Projects는 포스트에서 'project' 카테고리를 가져옵니다.
 */

import { getAllPostsMeta } from '@/lib/posts';
import MainPage from './pages/MainPage';

export default function HomePage() {
    // 서버에서 모든 포스트 읽기
    const posts = getAllPostsMeta();

    // 'project' 카테고리만 필터링
    const projects = posts.filter(post => post.category === 'project');

    // 최근 포스트 4개 (날짜 기준 내림차순)
    const recentPosts = posts
        .filter(post => post.date) // date가 있는 포스트만
        .sort((a, b) => new Date(b.date!).getTime() - new Date(a.date!).getTime())
        .slice(0, 4);

    return <MainPage projects={projects} recentPosts={recentPosts} />;
}
