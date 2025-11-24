/**
 * 블로그 카테고리 상수 정의
 *
 * ⚠️ 현재 미사용 파일
 *
 * 이 파일은 현재 사용되지 않습니다.
 * 카테고리는 hooks/usePostFilter.ts의 extractCategories 함수에서
 * 포스트 데이터로부터 동적으로 추출됩니다.
 *
 * 새 카테고리를 추가하려면 마크다운 파일의 Front Matter에
 * category 필드를 작성하면 자동으로 인식됩니다.
 */

export const CATEGORIES = ['all', 'dev', 'life', 'note'] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
    all: '전체',
    dev: '개발',
    life: '일상',
    note: '노트'
};
