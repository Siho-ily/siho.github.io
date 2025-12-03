/**
 * 메인 포트폴리오 페이지 (클라이언트 컴포넌트)
 *
 * About, Projects, Contact 섹션을 한 페이지에 표시합니다.
 */

'use client';

import type { PostMeta } from '@/types/post';
import { SectionTitle, EmptyState } from '@/components/ui';
import {
    ProfileSection,
    ActivitySection,
    SkillsSection,
    LinksSection,
    IntroductionSection,
    HeroSection
} from '@/components/layout';
import { RecentPostCard, ProjectCard } from '@/components/features';

type MainPageProps = {
    projects: PostMeta[]; // 프로젝트 카테고리 포스트들
    recentPosts: PostMeta[]; // 최근 포스트 4개
};

export default function MainPage({ projects, recentPosts }: MainPageProps) {
    return (
        <main className="max-w-full mx-auto">
            <HeroSection />

            <div className="max-w-6xl mx-auto mt-16">
                {/* About 섹션 */}
                <section id="about" className="mb-24 px-8 scroll-mt-16">
                    <SectionTitle>About Me</SectionTitle>
                    <div className="px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <ProfileSection />
                        <div className="lg:col-span-2">
                            <IntroductionSection />
                        </div>
                        <SkillsSection />
                        <LinksSection />
                        <ActivitySection />
                    </div>
                </section>

                {/* Projects 섹션 */}
                <section id="projects" className="mb-24 px-8 scroll-mt-20">
                    <SectionTitle>Projects</SectionTitle>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {projects.length > 0 ? (
                            projects.map(project => (
                                <ProjectCard key={project.id} project={project} />
                            ))
                        ) : (
                            <EmptyState message="아직 작성된 포스트가 없습니다." />
                        )}
                    </div>
                </section>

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
            </div>
        </main>
    );
}
