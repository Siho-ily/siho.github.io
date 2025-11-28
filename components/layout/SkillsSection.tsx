/**
 * SkillsSection 컴포넌트
 *
 * About 섹션의 스킬 목록을 표시합니다.
 */

import { SkillTag } from '../ui/SkillTag';

export function SkillsSection() {
    return (
        <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                <span className="border-b-2 border-sky-400 dark:border-gray-400 pb-1">Skills</span>
            </h3>
            <div className="space-y-3">
                <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Languages
                    </p>
                    <div className="flex flex-wrap gap-2">
                        <SkillTag>Javascript</SkillTag>
                        <SkillTag>Typescript</SkillTag>
                        <SkillTag>Java</SkillTag>
                        <SkillTag>Python</SkillTag>
                    </div>
                </div>
                <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Frameworks
                    </p>
                    <div className="flex flex-wrap gap-2">
                        <SkillTag>Next.js</SkillTag>
                        <SkillTag>Spring Boot</SkillTag>
                    </div>
                </div>
                <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Libraries
                    </p>
                    <div className="flex flex-wrap gap-2">
                        <SkillTag>React</SkillTag>
                        <SkillTag>react-router-dom</SkillTag>
                        <SkillTag>Tailwind CSS</SkillTag>
                        <SkillTag>Emotion-styled</SkillTag>
                        <SkillTag>Framer-Motion</SkillTag>
                        <SkillTag>Axios</SkillTag>
                    </div>
                </div>
                <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Tools
                    </p>
                    <div className="flex flex-wrap gap-2">
                        <SkillTag>Git</SkillTag>
                        <SkillTag>Vite</SkillTag>
                        <SkillTag>Slack</SkillTag>
                        <SkillTag>Notion</SkillTag>
                    </div>
                </div>
            </div>
        </div>
    );
}
