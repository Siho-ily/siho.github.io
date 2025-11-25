/**
 * 포스트 미디어 경로 처리 유틸리티
 *
 * 마크다운에서 사용하는 상대 경로를 브라우저가 이해할 수 있는
 * 실제 API 경로로 변환하는 도구입니다.
 */

/**
 * 상대 경로를 API 경로로 변환
 *
 * 마크다운에서 ![](image.png) 또는 ![](./image.png) 같은 상대 경로를
 * /api/posts-media/2025-11/my-post/image.png 같은 절대 경로로 변환합니다.
 *
 * @param yearMonth - "2025-11" 형식의 년-월 문자열
 * @param postId - 포스트 ID (폴더명)
 * @param isParentPath - ../로 시작하는지 여부 (상위 폴더 참조)
 * @param filename - 파일명 (예: "image.png")
 * @returns API 경로 문자열
 *
 * @example
 * // 포스트 폴더 안의 파일
 * buildMediaPath("2025-11", "my-post", false, "image.png")
 * → "/api/posts-media/2025-11/my-post/image.png"
 *
 * // 상위 폴더의 파일 (../)
 * buildMediaPath("2025-11", "my-post", true, "shared.png")
 * → "/api/posts-media/2025-11/shared.png"
 */
export function buildMediaPath(
    yearMonth: string,
    postId: string,
    isParentPath: boolean,
    filename: string
): string {
    // 기본 경로: /api/posts-media/2025-11
    const basePath = `/api/posts-media/${yearMonth}`;

    // ../로 시작하면 년-월 폴더에서 직접 가져옴
    // 아니면 포스트 폴더 안에서 가져옴
    return isParentPath ? `${basePath}/${filename}` : `${basePath}/${postId}/${filename}`;
}

/**
 * 마크다운 콘텐츠의 모든 경로를 변환
 *
 * 마크다운 본문에 있는 이미지와 첨부파일 경로를 찾아서
 * 실제로 동작하는 API 경로로 모두 바꿔줍니다.
 *
 * 처리 대상:
 * - 이미지: ![설명](image.png) → ![설명](/api/posts-media/.../image.png)
 * - 첨부파일: [다운로드](file.pdf) → [다운로드](/api/posts-media/.../file.pdf)
 *
 * 건너뛰는 것:
 * - 외부 URL: https://... (그대로 유지)
 * - 이미 변환된 경로: /api/posts-media/... (중복 변환 방지)
 *
 * @param content - 마크다운 본문 내용
 * @param year - 포스트 작성 연도
 * @param month - 포스트 작성 월
 * @param postId - 포스트 ID
 * @returns 경로가 변환된 마크다운 내용
 */
export function processMarkdownPaths(
    content: string,
    year: number,
    month: number,
    postId: string
): string {
    // "2025-11" 형식으로 변환
    // padStart(2, '0'): 한 자리 숫자를 두 자리로 (예: 9 → 09)
    const yearMonth = `${year}-${String(month).padStart(2, '0')}`;
    let processed = content;

    // === 1단계: 이미지 경로 변환 ===
    // 정규식 패턴: ![alt](path) 형식 찾기
    // 예: ![스크린샷](image.png) 또는 ![](./photo.jpg)
    const imagePattern = /!\[([^\]]*)\]\((\.\.?\/)?([^:/\]]+\.(jpg|jpeg|png|gif|svg|webp))\)/gi;

    processed = processed.replace(imagePattern, (_, alt, prefix, filename) => {
        // prefix: "./" 또는 "../" 또는 없음
        // filename: "image.png" 같은 파일명

        // 경로 생성 (".." 있으면 true)
        const path = buildMediaPath(yearMonth, postId, prefix === '../', filename);

        // 새로운 마크다운 이미지 문법으로 반환
        return `![${alt}](${path})`;
    });

    // === 2단계: 링크/첨부파일 경로 변환 ===
    // 정규식 패턴: [text](path) 형식 찾기
    // 예: [다운로드](file.pdf)
    const linkPattern = /\[([^\]]+)\]\((\.\.?\/)?([^:/\]]+\.[^)]+)\)/gi;

    processed = processed.replace(linkPattern, (match, text, prefix, filename) => {
        // 이미 처리된 경로는 건너뛰기 (무한 반복 방지)
        if (match.includes('/api/posts-media/')) {
            return match;
        }

        // 외부 URL은 건너뛰기
        // http:// 또는 https://로 시작하는 경우
        if (filename.startsWith('http')) {
            return match;
        }

        // 내부 파일이면 경로 변환
        const path = buildMediaPath(yearMonth, postId, prefix === '../', filename);
        return `[${text}](${path})`;
    });

    return processed;
}

/**
 * 년-월을 "YYYY-MM" 형식 문자열로 변환
 *
 * @param year - 연도 (예: 2025)
 * @param month - 월 (예: 11)
 * @returns "YYYY-MM" 형식 문자열 (예: "2025-11")
 *
 * @example
 * formatYearMonth(2025, 9) → "2025-09"  // 한 자리는 0 추가
 * formatYearMonth(2025, 11) → "2025-11"
 */
export function formatYearMonth(year: number, month: number): string {
    // padStart(2, '0'): 문자열 길이를 2로 만들고, 부족하면 왼쪽에 0 추가
    // 9 → "09", 11 → "11"
    return `${year}-${String(month).padStart(2, '0')}`;
}

/**
 * 포스트 날짜를 보기 좋은 형식으로 변환
 *
 * Front Matter의 date 필드가 있으면 그대로 사용하고,
 * 없으면 year-month로 fallback합니다.
 *
 * @param post - 포스트 메타데이터 (date, year, month 포함)
 * @returns 포맷된 날짜 문자열
 *
 * @example
 * // date 필드가 있는 경우
 * formatPostDate({date: "2025-01-15", year: 2025, month: 1, ...})
 * → "2025-01-15"
 *
 * formatPostDate({date: "2025-01-15 14:30:00", year: 2025, month: 1, ...})
 * → "2025-01-15 14:30:00"
 *
 * // date 필드가 없는 경우 (fallback)
 * formatPostDate({year: 2025, month: 1, ...})
 * → "2025-01"
 */
export function formatPostDate(post: { date?: string; year: number; month: number }): string {
    // date 필드가 있으면 그대로 사용
    if (post.date) {
        return post.date;
    }

    // 없으면 year-month 형식으로 fallback
    return formatYearMonth(post.year, post.month);
}
