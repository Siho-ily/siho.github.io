// Node.js 파일 시스템 모듈 (파일 읽기/쓰기용)
import fs from 'fs';
// 경로 처리 모듈 (파일 경로 조합용)
import path from 'path';
// 마크다운 Front Matter 파싱 라이브러리
// Front Matter: 마크다운 파일 맨 위의 --- 사이에 있는 메타데이터
import matter from 'gray-matter';
import yaml from 'js-yaml';
/**
 * 디렉토리 이름에서 년도와 월 추출
 * @param dirName - "2025-11" 같은 형식의 폴더명
 * @returns { year: 2025, month: 11 } 형태의 객체
 */
function parseYearMonth(dirName: string): { year: number; month: number } {
    const [yearStr, monthStr] = dirName.split('-');
    return {
        year: parseInt(yearStr, 10),
        month: parseInt(monthStr, 10)
    };
}
// 타입 정의 가져오기
import type { PostMeta, Post } from '@/types/post';

// posts/ 폴더의 절대 경로
// process.cwd()는 프로젝트 루트 디렉토리를 반환
const POSTS_DIR = path.join(process.cwd(), 'posts');
// 각 포스트 폴더 안의 마크다운 파일명
const INDEX_FILE = 'index.md';
/**
 * MDX 파싱 오류 방지용: HTML 블록 내 마크다운 자동 변환 및 블록 분리
 */
function preprocessMDXContent(content: string): string {
    let result = content;
    // HTML 블록 내 마크다운 치환 (굵게, 이탤릭, 코드 등)
    result = result.replace(
        /<([a-zA-Z]+)([^>]*)>([\s\S]*?)\*\*(.+?)\*\*([\s\S]*?)<\/\1>/g,
        (m, tag, attrs, before, bold, after) => {
            return `<${tag}${attrs}>${before}<strong>${bold}</strong>${after}</${tag}>`;
        }
    );
    result = result.replace(
        /<([a-zA-Z]+)([^>]*)>([\s\S]*?)\*(.+?)\*([\s\S]*?)<\/\1>/g,
        (m, tag, attrs, before, italic, after) => {
            return `<${tag}${attrs}>${before}<em>${italic}</em>${after}</${tag}>`;
        }
    );
    result = result.replace(
        /<([a-zA-Z]+)([^>]*)>([\s\S]*?)`(.+?)`([\s\S]*?)<\/\1>/g,
        (m, tag, attrs, before, code, after) => {
            return `<${tag}${attrs}>${before}<code>${code}</code>${after}</${tag}>`;
        }
    );
    // HTML 블록과 마크다운 사이에 빈 줄 추가
    result = result.replace(/([>])\n([^\n<#\-\*`\d\s])/g, '$1\n\n$2');
    result = result.replace(/([^>])\n(<[a-zA-Z])/g, '$1\n\n$2');
    return result;
}

/**
 * ID로 특정 포스트의 전체 내용 가져오기 (MDX 전처리 포함)
 */
export function getPostById(id: string): Post | null {
    if (!fs.existsSync(POSTS_DIR)) {
        return null;
    }

    const yearMonthDirs = fs.readdirSync(POSTS_DIR);
    for (const yearMonthDir of yearMonthDirs) {
        const yearMonthPath = path.join(POSTS_DIR, yearMonthDir);
        if (!fs.statSync(yearMonthPath).isDirectory()) {
            continue;
        }

        const { year, month } = parseYearMonth(yearMonthDir);
        const postPath = path.join(yearMonthPath, id);
        const indexPath = path.join(postPath, INDEX_FILE);

        if (fs.existsSync(indexPath)) {
            const fileContents = fs.readFileSync(indexPath, 'utf8');
            const { data, content } = matter(fileContents, {
                engines: {
                    yaml: (s: string) => {
                        return yaml.load(s, { schema: yaml.CORE_SCHEMA }) as Record<
                            string,
                            unknown
                        >;
                    }
                }
            });

            const safeContent = preprocessMDXContent(content);
            return {
                ...createPostMeta(id, data, year, month),
                content: safeContent
            };
        }
    }

    return null;
}
/**
 * Front Matter 데이터를 PostMeta 객체로 변환
 *
 * @param postId - 포스트 ID (폴더명)
 * @param data - gray-matter로 파싱한 Front Matter 데이터
 * @param year - 포스트 작성 연도
 * @param month - 포스트 작성 월
 * @returns PostMeta 타입의 객체
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function createPostMeta(postId: string, data: any, year: number, month: number): PostMeta {
    return {
        id: postId,
        title: data.title || 'Untitled',
        category: data.category || 'uncategorized',
        year,
        month,
        date: data.date || undefined,
        summary: data.summary || '',
        tags: data.tags || [],
        thumbnailUrl: data.thumbnailUrl || null
    };
}

/**
 * 모든 포스트의 메타데이터 가져오기
 *
 * posts/ 폴더를 순회하며 모든 포스트의 기본 정보를 읽어옵니다.
 * 홈 페이지에서 포스트 목록을 표시할 때 사용됩니다.
 */
export function getAllPostsMeta(): PostMeta[] {
    if (!fs.existsSync(POSTS_DIR)) {
        return [];
    }

    const posts: PostMeta[] = [];
    const yearMonthDirs = fs.readdirSync(POSTS_DIR);

    for (const yearMonthDir of yearMonthDirs) {
        const yearMonthPath = path.join(POSTS_DIR, yearMonthDir);

        if (!fs.statSync(yearMonthPath).isDirectory()) {
            continue;
        }

        const { year, month } = parseYearMonth(yearMonthDir);
        const postDirs = fs.readdirSync(yearMonthPath);

        for (const postDir of postDirs) {
            const postPath = path.join(yearMonthPath, postDir);

            if (!fs.statSync(postPath).isDirectory()) {
                continue;
            }

            const indexPath = path.join(postPath, INDEX_FILE);

            if (!fs.existsSync(indexPath)) {
                continue;
            }

            const fileContents = fs.readFileSync(indexPath, 'utf8');
            const { data } = matter(fileContents, {
                engines: {
                    yaml: (s: string) => {
                        return yaml.load(s, { schema: yaml.CORE_SCHEMA }) as Record<
                            string,
                            unknown
                        >;
                    }
                }
            });

            posts.push(createPostMeta(postDir, data, year, month));
        }
    }

    return posts;
}

/**
 * 모든 포스트 ID 가져오기
 *
 * posts/ 폴더를 순회하며 모든 포스트의 ID를 배열로 반환합니다.
 *
 * @returns 포스트 ID 배열
 */
export function getAllPostIds(): string[] {
    return getAllPostsMeta().map(post => post.id);
}

/**
 * ID로 특정 포스트의 전체 내용 가져오기
 *
 * 포스트 상세 페이지에서 사용됩니다.
 * 메타데이터 + 본문 내용을 모두 반환합니다.
 *
 * @param id - 포스트 ID (URL에서 가져온 값)
 * @returns Post 객체 (메타데이터 + 본문) 또는 null (없으면)
 *
 * @example
 * getPostById("my-first-post") → Post 객체 또는 null
 */
