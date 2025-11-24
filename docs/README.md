# 프로젝트 문서

블로그 개발 및 관리를 위한 가이드 모음입니다.

## 📚 문서 목록

### [개발 가이드 (DEVELOPMENT.md)](./DEVELOPMENT.md)

-   포스트 작성 방법
-   UI 커스터마이징
-   기능 수정하기
-   성능 최적화
-   문제 해결

**대상**: 블로그 관리자, 개발자

### [아키텍처 가이드 (ARCHITECTURE.md)](./ARCHITECTURE.md)

-   시스템 전체 구조
-   레이어별 설명
-   데이터 흐름
-   디자인 패턴
-   성능 특성

**대상**: 개발자, 시스템 이해가 필요한 사람

### [Git 워크플로우 (GIT_WORKFLOW.md)](./GIT_WORKFLOW.md)

-   브랜치 전략
-   커밋 메시지 규칙
-   일반적인 작업 흐름
-   자주 쓰는 명령어
-   실수 복구 방법

**대상**: 모든 기여자

---

## 🚀 빠른 시작

### 포스트만 작성하고 싶다면

→ [DEVELOPMENT.md - 포스트 작성하기](./DEVELOPMENT.md#-포스트-작성하기)

### 디자인을 변경하고 싶다면

→ [DEVELOPMENT.md - UI 커스터마이징](./DEVELOPMENT.md#-ui-커스터마이징)

### 코드 구조를 이해하고 싶다면

→ [ARCHITECTURE.md](./ARCHITECTURE.md)

### Git 사용법이 궁금하다면

→ [GIT_WORKFLOW.md](./GIT_WORKFLOW.md)

---

## 📖 추천 읽기 순서

### 1단계: 기본 사용

```
1. README.md (프로젝트 개요)
2. DEVELOPMENT.md (포스트 작성 섹션)
3. GIT_WORKFLOW.md (기본 명령어)
```

### 2단계: 커스터마이징

```
1. DEVELOPMENT.md (UI 커스터마이징)
2. ARCHITECTURE.md (컴포넌트 구조)
```

### 3단계: 고급 개발

```
1. ARCHITECTURE.md (전체)
2. DEVELOPMENT.md (기능 수정)
3. GIT_WORKFLOW.md (고급 워크플로우)
```

---

## 🛠️ 주요 작업별 가이드

### 새 포스트 작성

```bash
# 1. 폴더 생성
mkdir -p posts/2025-11/my-post

# 2. index.md 작성
# Front Matter + 본문 작성

# 3. Git 커밋
git add posts/2025-11/my-post/
git commit -m "post: 내 포스트 제목"
git push origin main
```

자세한 내용: [DEVELOPMENT.md - 포스트 작성](./DEVELOPMENT.md#-포스트-작성하기)

### 블로그 색상 변경

```tsx
// app/globals.css
// indigo-600 → 원하는 색상으로 전체 치환
```

자세한 내용: [DEVELOPMENT.md - 색상 테마 변경](./DEVELOPMENT.md#색상-테마-변경)

### 새 기능 추가

```bash
# 1. 브랜치 생성
git checkout -b feature/new-feature

# 2. 코드 작성
# components/, hooks/, lib/ 등 수정

# 3. 테스트
npm run build

# 4. 커밋 및 병합
git commit -am "feat: 새 기능 설명"
git checkout main
git merge feature/new-feature
git push origin main
```

자세한 내용:

-   [ARCHITECTURE.md - 레이어 구조](./ARCHITECTURE.md#️-레이어-구조)
-   [GIT_WORKFLOW.md - 코드 수정 작업](./GIT_WORKFLOW.md#2-코드-수정-작업)

---

## 🔍 FAQ

### Q: 포스트는 어디에 저장하나요?

**A**: `posts/{YYYY-MM}/{post-id}/index.md` 형식으로 저장합니다.

### Q: 이미지는 어떻게 삽입하나요?

**A**: 포스트 폴더에 이미지 파일을 넣고 `![설명](image.png)` 형식으로 작성합니다.

### Q: 카테고리를 추가하려면?

**A**: 포스트의 `category` 필드만 변경하면 자동으로 필터에 추가됩니다.

### Q: 빌드 에러가 나요

**A**: [DEVELOPMENT.md - 문제 해결](./DEVELOPMENT.md#-문제-해결) 참고

### Q: Git 명령어를 잘 모르겠어요

**A**: [GIT_WORKFLOW.md - 자주 사용하는 명령어](./GIT_WORKFLOW.md#-자주-사용하는-명령어) 참고

---

## 📞 도움이 필요한 경우

1. **문서 검색**: 이 문서들에서 키워드 검색
2. **GitHub Issues**: 버그 리포트 또는 기능 제안
3. **코드 주석**: 각 파일의 주석 참고

---

## 🔄 문서 업데이트

이 문서들은 프로젝트와 함께 지속적으로 업데이트됩니다.

**최근 업데이트**: 2025-11-24

**변경사항**:

-   초기 문서 작성
-   개발 가이드, 아키텍처, Git 워크플로우 추가
