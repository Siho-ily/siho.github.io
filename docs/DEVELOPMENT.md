# 개발 가이드

## 📝 포스트 작성하기

### 1. 새 포스트 만들기

```bash
# 폴더 구조 생성
posts/
└── 2025-11/           # YYYY-MM 형식
    └── my-post-title/  # URL에 사용될 ID
        ├── index.md    # 포스트 본문
        ├── image.png   # 이미지 파일들
        └── file.pdf    # 첨부파일들
```

### 2. index.md 작성

```markdown
---
title: 포스트 제목
category: dev
date: 2025-12-04
summary: 메인 페이지에 표시될 요약 (2줄 이내 권장)
tags: [tag1, tag2, tag3]
thumbnailUrl: null
---

# 본문 시작

여기에 마크다운 내용을 작성합니다.

## 이미지 삽입

![설명](image.png)
![또는](./image.png)

## 첨부파일

[다운로드](file.pdf)
```

### Front Matter 필드

| 필드           | 필수 | 설명                           |
| -------------- | ---- | ------------------------------ |
| `title`        | ✅   | 포스트 제목                    |
| `category`     | ✅   | 카테고리 (동적 생성됨)         |
| `date`         | ✅   | 작성일 (YYYY-MM-DD 형식)       |
| `summary`      | ⚠️   | 목록에 표시될 요약문 (권장)    |
| `tags`         | ❌   | 검색용 태그 배열               |
| `thumbnailUrl` | ❌   | 썸네일 이미지 경로 (null 가능) |

---

## 🎨 UI 커스터마이징

### 블로그 제목/설명 변경

**파일**: `components/ui/BlogHeader.tsx`

```tsx
<h1 className="text-3xl font-bold text-gray-900">여기를 수정</h1>
<p className="mt-2 text-sm text-gray-500">
    여기를 수정
</p>
```

### 색상 테마 변경

**파일**: `app/globals.css`

주요 색상을 찾아 변경:

-   `indigo-600` → 원하는 색상 (예: `blue-600`, `purple-600`)
-   `gray-900` → 메인 텍스트 색상

### 정렬 옵션 변경

**파일**: `components/features/SearchToolbar.tsx`

```tsx
<option value="latest">최신순</option>
<option value="oldest">오래된 순</option>
// 필요하면 옵션 추가
```

---

## 🔧 기능 수정하기

### 카테고리 레이블 커스터마이징

카테고리는 자동으로 생성되지만, 표시 이름을 바꾸려면:

**파일**: `components/features/CategoryFilter.tsx`

```tsx
function getCategoryLabel(category: string): string {
    if (category === 'all') return '전체';
    // 여기에 매핑 추가
    if (category === 'dev') return '개발';
    if (category === 'life') return '일상';
    return category; // 기본값
}
```

### 포스트 카드 레이아웃 변경

**파일**: `components/features/PostCard.tsx`

-   썸네일 크기: `w-20 h-20` → 원하는 크기
-   그리드 레이아웃: `app/blog/PostsClient.tsx`의 `grid-cols-1 md:grid-cols-2`

### 검색 필드 추가

**예**: 본문 내용도 검색하고 싶다면

1. `types/post.ts`에 필드 추가
2. `lib/posts.ts`에서 데이터 읽기
3. `hooks/usePostFilter.ts`의 `filterBySearch` 수정

---

## ⚡ 성능 최적화 (나중에 필요시)

### 페이지네이션 추가

포스트가 **500개 이상** 될 때 권장

```tsx
// hooks/usePagination.ts (새로 생성)
export function usePagination(items: any[], itemsPerPage = 20) {
    const [page, setPage] = useState(1);
    const totalPages = Math.ceil(items.length / itemsPerPage);
    const paginatedItems = items.slice((page - 1) * itemsPerPage, page * itemsPerPage);
    return { paginatedItems, page, setPage, totalPages };
}
```

### 메타데이터 캐싱

빌드 시간을 줄이고 싶다면:

```bash
# scripts/generate-index.js 생성
# 빌드 전에 posts/index.json 생성
# lib/posts.ts에서 JSON 파일 읽기
```

### 이미지 최적화

Next.js Image 컴포넌트 사용:

```tsx
import Image from 'next/image';

<Image src={post.thumbnailUrl} alt="thumbnail" width={80} height={80} />;
```

---

## 🐛 문제 해결

### 빌드 에러

```bash
# 타입 에러 확인
npm run build

# 린트 에러 확인
npm run lint
```

### 포스트가 안 보임

1. `posts/{YYYY-MM}/{post-id}/index.md` 구조 확인
2. Front Matter 형식 확인 (YAML)
3. 개발 서버 재시작

### 이미지가 안 보임

1. 파일 경로 확인: `./image.png` 또는 `image.png`
2. API 라우트 확인: `/api/posts-media/[...path]/route.ts`
3. 브라우저 개발자 도구에서 404 에러 확인

### 카테고리가 안 보임

-   포스트에 `category` 필드 확인
-   동적 생성이므로 포스트가 있어야 표시됨

---

## 💡 팁

### 빠른 포스트 작성

```bash
# 템플릿 생성 스크립트 (선택사항)
# scripts/new-post.sh
mkdir -p "posts/$(date +%Y-%m)/$1"
cat > "posts/$(date +%Y-%m)/$1/index.md" << EOF
---
title: $2
category: dev
date: $(date +%Y-%m-%d)
summary:
tags: []
thumbnailUrl: null
---

# $2

EOF
```

사용: `./scripts/new-post.sh my-post "내 포스트 제목"`

### 개발 중 실시간 미리보기

```bash
npm run dev
# http://localhost:3000 - 포트폴리오 메인
# http://localhost:3000/blog - 블로그 목록
# http://localhost:3000/blog/[post-id] - 포스트 상세
```

### 마크다운 에디터 추천

-   VSCode + Markdown Preview Enhanced
-   Obsidian (로컬 폴더 연동)
-   Typora
