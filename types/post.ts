/**
 * 포스트 메타데이터 타입
 * 포스트 목록에 표시되는 기본 정보들
 */
export type PostMeta = {
    id: string; // 포스트 고유 ID (폴더명)
    title: string; // 포스트 제목
    category: string; // 카테고리 (dev, life, note 등)
    year: number; // 작성 연도
    month: number; // 작성 월
    date?: string; // 작성 날짜 (YYYY-MM-DD 또는 YYYY-MM-DD HH:mm:ss 형식, 선택사항)
    summary: string; // 요약문 (목록에 표시됨)
    tags: string[]; // 태그 배열 (검색용)
    thumbnailUrl?: string | null; // 썸네일 이미지 경로 (선택사항)
};

/**
 * 포스트 전체 데이터 타입
 * PostMeta + 본문 내용
 */
export type Post = PostMeta & {
    content: string; // 마크다운 본문 내용
};
