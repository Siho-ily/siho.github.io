# Siho's Git Blog

Markdown 파일을 Git에 커밋하면 자동으로 블로그에 게시되는 정적 블로그 시스템입니다.

## 주요 기능

-   📝 **Markdown 기반 포스트 작성**: Front Matter로 메타데이터 관리
-   🖼️ **이미지/첨부파일 자동 처리**: 상대 경로로 작성하면 자동 변환
-   🔍 **검색 및 필터**: 제목, 태그 검색과 카테고리 필터링
-   📱 **반응형 디자인**: Tailwind CSS v4 사용
-   ⚡ **빠른 빌드**: Next.js 16 + Turbopack
-   🎨 **마크다운 스타일링**: @tailwindcss/typography로 깔끔한 본문 렌더링

## 시작하기

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드 및 배포

```bash
npm run build
npm start
```

## 포스트 작성 방법

포스트는 `posts/{YYYY-MM}/{post-id}/index.md` 구조로 작성합니다.

### 디렉토리 구조

```
posts/
├── 2025-02/
│   ├── my-first-post/
│   │   ├── index.md
│   │   ├── image.png
│   │   └── attachment.pdf
│   └── another-post/
│       └── index.md
└── 2025-03/
    └── new-post/
        └── index.md
```

### Front Matter 예시

```markdown
---
title: 내 첫 포스트
category: dev
summary: 포스트에 대한 간단한 설명
tags: [react, nextjs, typescript]
thumbnailUrl: ./thumbnail.jpg
---

# 본문 시작

여기에 마크다운 내용을 작성합니다.
```

### 이미지 삽입

포스트 폴더에 이미지를 넣고 파일명만 작성하면 됩니다:

```markdown
![이미지 설명](image.png)
![또는 상대경로](./image.png)
```

### 첨부파일 링크

```markdown
[다운로드](./attachment.pdf)
```

자세한 내용은 [포스트 작성 가이드](./posts/README.md)를 참고하세요.

## 📚 문서

-   [포스트 작성 가이드](./posts/README.md) - 포스트 작성 방법
-   [개발 문서](./docs/README.md) - 개발 가이드, 아키텍처, Git 워크플로우

## 프로젝트 구조

```
blog/
├── app/                    # Next.js 앱 라우터
│   ├── posts/[id]/         # 포스트 상세 페이지
│   ├── api/posts-media/    # 미디어 파일 서빙 API
│   ├── page.tsx            # 홈 페이지 (서버 컴포넌트)
│   └── home-client.tsx     # 홈 페이지 (클라이언트 컴포넌트)
├── components/             # 재사용 컴포넌트
├── hooks/                  # 커스텀 훅
├── lib/                    # 유틸리티 함수
│   ├── posts.ts            # 포스트 데이터 읽기
│   └── pathProcessor.ts    # 경로 변환 유틸리티
├── types/                  # TypeScript 타입 정의
├── constants/              # 상수 정의
└── posts/                  # 마크다운 포스트 저장소
```

## 기술 스택

-   **Framework**: Next.js 16 (App Router)
-   **Language**: TypeScript 5
-   **Styling**: Tailwind CSS v4
-   **Markdown**: next-mdx-remote, gray-matter
-   **UI**: React 19

## 배포

Vercel, Netlify 등 정적 사이트 호스팅 서비스에 배포 가능합니다.

### Vercel 배포

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel
```

자세한 내용은 [Next.js 배포 문서](https://nextjs.org/docs/app/building-your-application/deploying)를 참고하세요.
