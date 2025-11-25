/**
 * 메인 포트폴리오 페이지 (클라이언트 컴포넌트)
 *
 * About, Projects, Contact 섹션을 한 페이지에 표시합니다.
 */

'use client';

import type { PostMeta } from '@/types/post';
import { SectionTitle } from '@/components/SectionTitle';
import { EmptyState } from '@/components/EmptyState';
import { ProfileSection } from '@/components/ProfileSection';
import { ActivitySection } from '@/components/ActivitySection';
import { SkillsSection } from '@/components/SkillsSection';
import { LinksSection } from '@/components/LinksSection';
import { HeroSection } from '@/components/HeroSection';
import { RecentPostCard } from '@/components/RecentPostCard';
import { ProjectCard } from '@/components/ProjectCard';

type MainPageProps = {
    projects: PostMeta[]; // 프로젝트 카테고리 포스트들
    recentPosts: PostMeta[]; // 최근 포스트 4개
};

export default function MainPage({ projects, recentPosts }: MainPageProps) {
    return (
        <main className="max-w-full mx-auto">
            <HeroSection />

            {/* Recent Posts 섹션 */}
            <section id="recent" className="mb-24 px-8 scroll-mt-16">
                <SectionTitle>Recent Posts</SectionTitle>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {recentPosts.length > 0 ? (
                        recentPosts.map(post => <RecentPostCard key={post.id} post={post} />)
                    ) : (
                        <EmptyState message="아직 포스트가 없습니다." variant="dashed" />
                    )}
                </div>
            </section>

            {/* About 섹션 */}
            <section id="about" className="mb-24 px-8 scroll-mt-16">
                <SectionTitle>About Me</SectionTitle>
                <div className="px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <ProfileSection />
                    <ActivitySection />
                    <SkillsSection />
                    <LinksSection />
                </div>
            </section>

            {/* Projects 섹션 */}
            <section id="projects" className="mb-24 px-8 scroll-mt-20">
                <SectionTitle>Projects</SectionTitle>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.length > 0 ? (
                        projects.map(project => <ProjectCard key={project.id} project={project} />)
                    ) : (
                        <EmptyState message="아직 작성된 포스트가 없습니다." />
                    )}
                </div>
            </section>
        </main>
    );
}
