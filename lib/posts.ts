// Node.js 파일 시스템 모듈 (파일 읽기/쓰기용)
import fs from 'fs';
// 경로 처리 모듈 (파일 경로 조합용)
import path from 'path';
// 마크다운 Front Matter 파싱 라이브러리
// Front Matter: 마크다운 파일 맨 위의 --- 사이에 있는 메타데이터
import matter from 'gray-matter';
// 타입 정의 가져오기
import type { PostMeta, Post } from '@/types/post';

// posts/ 폴더의 절대 경로
// process.cwd()는 프로젝트 루트 디렉토리를 반환
const POSTS_DIR = path.join(process.cwd(), 'posts');
// 각 포스트 폴더 안의 마크다운 파일명
const INDEX_FILE = 'index.md';

/**
 * 디렉토리 이름에서 년도와 월 추출
 *
 * @param dirName - "2025-11" 같은 형식의 폴더명
 * @returns { year: 2025, month: 11 } 형태의 객체
 *
 * @example
 * parseYearMonth("2025-11") → { year: 2025, month: 11 }
 */
function parseYearMonth(dirName: string): { year: number; month: number } {
    // "-"를 기준으로 문자열 분리
    // "2025-11" → ["2025", "11"]
    const [yearStr, monthStr] = dirName.split('-');
    return {
        year: parseInt(yearStr, 10), // 문자열 → 숫자 변환 (10진수)
        month: parseInt(monthStr, 10)
    };
}

/**
 * Front Matter 데이터를 PostMeta 객체로 변환
 *
 * Front Matter에서 읽은 데이터를 우리가 사용할 형식으로 정리합니다.
 * 값이 없으면 기본값을 사용합니다.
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
        // data.title이 없으면 "Untitled" 사용 (|| 연산자)
        title: data.title || 'Untitled',
        category: data.category || 'uncategorized',
        year,
        month,
        summary: data.summary || '',
        tags: data.tags || [], // 배열이 없으면 빈 배열
        thumbnailUrl: data.thumbnailUrl || null
    };
}

/**
 * 모든 포스트의 메타데이터 가져오기
 *
 * posts/ 폴더를 순회하며 모든 포스트의 기본 정보를 읽어옵니다.
 * 홈 페이지에서 포스트 목록을 표시할 때 사용됩니다.
 *
 * 폴더 구조: posts/{year-month}/{post-id}/index.md
 * 예시: posts/2025-11/my-first-post/index.md
 *
 * @returns PostMeta 배열 (모든 포스트의 메타데이터)
 */
export function getAllPostsMeta(): PostMeta[] {
    // posts 폴더가 없으면 빈 배열 반환
    if (!fs.existsSync(POSTS_DIR)) {
        return [];
    }

    const posts: PostMeta[] = [];

    // posts/ 폴더 안의 모든 항목 읽기
    // 예: ["2025-11", "2025-10", "README.md"]
    const yearMonthDirs = fs.readdirSync(POSTS_DIR);

    // 각 년-월 폴더를 순회
    for (const yearMonthDir of yearMonthDirs) {
        // 전체 경로 생성: posts/2025-11
        const yearMonthPath = path.join(POSTS_DIR, yearMonthDir);

        // 폴더가 아니면 건너뛰기 (README.md 같은 파일 무시)
        if (!fs.statSync(yearMonthPath).isDirectory()) {
            continue;
        }

        // "2025-11" → { year: 2025, month: 11 }
        const { year, month } = parseYearMonth(yearMonthDir);

        // 년-월 폴더 안의 포스트 폴더들 읽기
        // 예: ["my-first-post", "another-post"]
        const postDirs = fs.readdirSync(yearMonthPath);

        // 각 포스트 폴더를 순회
        for (const postDir of postDirs) {
            // 전체 경로: posts/2025-11/my-first-post
            const postPath = path.join(yearMonthPath, postDir);

            // 폴더가 아니면 건너뛰기
            if (!fs.statSync(postPath).isDirectory()) {
                continue;
            }

            // index.md 파일 경로
            const indexPath = path.join(postPath, INDEX_FILE);

            // index.md 파일이 없으면 건너뛰기
            if (!fs.existsSync(indexPath)) {
                continue;
            }

            // 파일 내용 읽기 (UTF-8 인코딩)
            const fileContents = fs.readFileSync(indexPath, 'utf8');

            // gray-matter로 Front Matter 파싱
            // data: Front Matter 데이터 (---)
            // content: 본문 내용 (여기서는 사용 안 함)
            const { data } = matter(fileContents);

            // PostMeta 객체 생성하여 배열에 추가
            posts.push(createPostMeta(postDir, data, year, month));
        }
    }

    return posts;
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
export function getPostById(id: string): Post | null {
    // posts 폴더가 없으면 null 반환
    if (!fs.existsSync(POSTS_DIR)) {
        return null;
    }

    // 모든 년-월 폴더 읽기
    const yearMonthDirs = fs.readdirSync(POSTS_DIR);

    // 각 년-월 폴더를 순회하며 해당 ID의 포스트 찾기
    for (const yearMonthDir of yearMonthDirs) {
        const yearMonthPath = path.join(POSTS_DIR, yearMonthDir);

        // 폴더가 아니면 건너뛰기
        if (!fs.statSync(yearMonthPath).isDirectory()) {
            continue;
        }

        // 포스트 경로: posts/2025-11/my-first-post
        const postPath = path.join(yearMonthPath, id);
        // index.md 경로
        const indexPath = path.join(postPath, INDEX_FILE);

        // index.md 파일이 있으면 읽기
        if (fs.existsSync(indexPath)) {
            // 파일 내용 읽기
            const fileContents = fs.readFileSync(indexPath, 'utf8');

            // Front Matter와 본문 모두 파싱
            // data: Front Matter 데이터
            // content: 마크다운 본문
            const { data, content } = matter(fileContents);

            // 년-월 파싱
            const { year, month } = parseYearMonth(yearMonthDir);

            // PostMeta + content를 합쳐서 Post 객체 반환
            // ... 은 스프레드 연산자 (객체 복사)
            return {
                ...createPostMeta(id, data, year, month),
                content // 본문 추가
            };
        }
    }

    // 포스트를 찾지 못하면 null 반환
    return null;
}

/**
 * 모든 포스트 ID 목록 가져오기 (동적 라우팅용)
 */
export function getAllPostIds(): string[] {
    const posts = getAllPostsMeta();
    return posts.map(post => post.id);
}
