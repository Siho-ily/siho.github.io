# 포스트 작성 가이드

## 디렉토리 구조

```
posts/
├── 2025-02/
│   ├── sample-post/
│   │   ├── index.md
│   │   ├── image1.png
│   │   └── diagram.svg
│   └── another-post/
│       ├── index.md
│       └── screenshot.jpg
├── 2025-03/
│   └── new-post/
│       └── index.md
└── README.md
```

## 마크다운 파일 작성 양식

각 포스트 폴더의 `index.md` 파일에 다음과 같은 Front Matter를 포함해야 합니다:

```markdown
---
title: 포스트 제목
category: dev
summary: 포스트 요약 (2줄 이내)
tags: [tag1, tag2, tag3]
thumbnailUrl: ./thumbnail.jpg
---
```

# 본문 내용

여기에 마크다운으로 본문을 작성합니다.

## 이미지 삽입

![설명](./image1.png)
```

## Front Matter 필드 설명

-   **title**: 포스트 제목 (필수)
-   **category**: 카테고리 (`dev`, `life`, `note` 등)
-   **summary**: 메인 화면에 표시될 요약문
-   **tags**: 태그 배열 형식
-   **thumbnailUrl**: 썸네일 이미지 경로 (상대경로 사용 가능)

## 폴더명 규칙

-   폴더명은 URL에 사용될 ID가 됩니다
-   예: `sample-post` → `/posts/sample-post`
-   영문, 숫자, 하이픈(-) 사용 권장

## 년-월 디렉토리

-   `YYYY-MM` 형식의 디렉토리에 포스트 폴더를 생성
-   예: `2025-02`, `2025-03`

## 이미지 및 첨부파일

-   포스트 폴더 안에 이미지와 첨부파일을 함께 저장
-   마크다운에서 파일명만 작성: `![설명](image.png)` 또는 `![설명](./image.png)`
    -   예: `![스크린샷](screenshot.jpg)`
-   자동으로 올바른 경로로 변환되어 표시됨
-   파일은 복사되지 않고 포스트 폴더에서 직접 서빙됨
-   포스트 삭제 시 관련 파일이 함께 삭제되어 관리가 용이
