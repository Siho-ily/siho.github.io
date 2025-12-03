# 아키텍처 가이드

## 📐 전체 구조

```
┌─────────────────────────────────────────────────────────┐
│                     사용자 브라우저                        │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                  Next.js App Router                      │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Server Component (SSG)                         │   │
│  │  • app/page.tsx - 포트폴리오 메인 페이지         │   │
│  │  • app/blog/page.tsx - 블로그 목록 페이지        │   │
│  │  • app/blog/[id]/page.tsx - 포스트 상세         │   │
│  │  • 빌드 시 정적 HTML 생성                        │   │
│  └─────────────────────────────────────────────────┘   │
│                          ↓                               │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Client Component                                │   │
│  │  • app/MainPage.tsx - 포트폴리오 UI              │   │
│  │  • app/blog/PostsClient.tsx - 블로그 인터랙션    │   │
│  │  • 검색, 필터, 정렬 등 클라이언트 로직           │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                 API Routes (동적 서빙)                   │
│  • app/api/posts-media/[...path]/route.ts              │
│  • 이미지 및 첨부파일 제공                              │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│                  파일 시스템 (posts/)                    │
│  • 마크다운 파일 저장소                                 │
│  • 이미지 및 첨부파일 저장                              │
└─────────────────────────────────────────────────────────┘
```

---

## 🏗️ 레이어 구조

### 1. Presentation Layer (프레젠테이션 계층)

**역할**: UI 렌더링 및 사용자 인터랙션

```
components/
├── features/              # 기능 중심 컴포넌트
│   ├── CategoryFilter.tsx     # 카테고리 필터 UI
│   ├── SearchToolbar.tsx      # 검색/정렬 툴바
│   ├── PostCard.tsx           # 포스트 카드 UI
│   ├── PostList.tsx           # 포스트 목록 렌더링
│   ├── PostHeader.tsx         # 포스트 상세 헤더
│   ├── RecentPostCard.tsx     # 최근 포스트 카드
│   └── ProjectCard.tsx        # 프로젝트 카드
│
├── layout/                # 레이아웃 컴포넌트
│   ├── HeroSection.tsx        # 메인 히어로 섹션
│   ├── IntroductionSection.tsx # 소개 섹션
│   ├── ProfileSection.tsx     # 프로필 섹션
│   ├── SkillsSection.tsx      # 기술 섹션
│   ├── LinksSection.tsx       # 링크 섹션
│   ├── ActivitySection.tsx    # 활동 섹션
│   └── Navigation.tsx         # 네비게이션
│
└── ui/                    # 재사용 UI 컴포넌트
    ├── BlogHeader.tsx         # 블로그 헤더
    ├── SectionTitle.tsx       # 섹션 제목
    ├── SkillTag.tsx           # 기술 태그
    ├── PostThumbnail.tsx      # 썸네일 이미지
    └── EmptyState.tsx         # 빈 상태 UI
```

**특징**:

-   features: 특정 기능과 데이터 처리
-   layout: 페이지 구조와 섹션
-   ui: 재사용 가능한 작은 UI 요소
-   Props를 통해 데이터 수신

### 2. Business Logic Layer (비즈니스 로직 계층)

**역할**: 상태 관리 및 데이터 처리 로직

```
hooks/
└── usePostFilter.ts       # 필터링/검색/정렬 로직
    ├── extractCategories()    # 카테고리 추출
    ├── filterByCategory()     # 카테고리 필터링
    ├── filterBySearch()       # 검색 필터링
    └── sortByDate()           # 날짜 정렬
```

**특징**:

-   React Hooks로 구현
-   상태 관리 (useState)
-   메모이제이션 (useMemo)
-   UI와 분리된 로직

### 3. Data Access Layer (데이터 접근 계층)

**역할**: 파일 시스템 접근 및 데이터 변환

```
lib/
├── posts.ts               # 포스트 데이터 읽기
│   ├── getAllPostsMeta()      # 모든 포스트 메타데이터
│   ├── getPostById()          # 특정 포스트 조회
│   └── getAllPostIds()        # 포스트 ID 목록
│
└── pathProcessor.ts       # 경로 변환 유틸리티
    ├── buildMediaPath()       # 미디어 경로 생성
    ├── processMarkdownPaths() # 마크다운 경로 변환
    └── formatYearMonth()      # 날짜 포맷
```

**특징**:

-   Node.js fs 모듈 사용
-   서버 사이드에서만 실행
-   데이터 구조 변환

### 4. API Layer (API 계층)

**역할**: 동적 리소스 제공

```
app/api/
└── posts-media/[...path]/
    └── route.ts           # 미디어 파일 서빙
        ├── GET()              # HTTP GET 핸들러
        ├── getContentType()   # MIME 타입 결정
        └── isFileAccessible() # 파일 접근 가능 여부
```

**특징**:

-   Next.js API Routes
-   동적 파일 서빙
-   캐싱 헤더 설정

---

## 🔄 데이터 흐름

### 홈 페이지 (/)

```
1. 빌드 시점
   ├─ app/page.tsx (서버 컴포넌트)
   │  └─ getAllPostsMeta() 호출
   │     ├─ 'project' 카테고리 필터링 → projects
   │     └─ 최근 포스트 4개 추출 → recentPosts
   │
   └─ 정적 HTML 생성 (SSG)

2. 브라우저 로드
   ├─ 정적 HTML 전송
   │  └─ projects, recentPosts 데이터 포함
   │
   └─ app/MainPage.tsx 하이드레이션
      ├─ HeroSection 렌더링
      ├─ About 섹션 렌더링
      │  ├─ IntroductionSection
      │  ├─ ProfileSection
      │  ├─ SkillsSection
      │  ├─ LinksSection
      │  └─ ActivitySection
      ├─ Projects 섹션 렌더링
      │  └─ ProjectCard 목록
      └─ Recent Posts 섹션 렌더링
         └─ RecentPostCard 목록
```

### 블로그 목록 페이지 (/blog)

```
1. 빌드 시점
   ├─ app/blog/page.tsx (서버 컴포넌트)
   │  └─ getAllPostsMeta() 호출
   │     └─ 파일 시스템에서 모든 포스트 메타데이터 읽기
   │        └─ Front Matter 파싱 (gray-matter)
   │
   └─ 정적 HTML 생성 (SSG)

2. 브라우저 로드
   ├─ 정적 HTML 전송
   │  └─ 포스트 메타데이터 포함 (JSON)
   │
   └─ app/blog/PostsClient.tsx 하이드레이션
      └─ usePostFilter 초기화
         ├─ extractCategories() - 카테고리 추출
         └─ 초기 정렬 적용

3. 사용자 인터랙션
   ├─ 검색어 입력
   │  └─ filterBySearch() 실행
   │
   ├─ 카테고리 선택
   │  └─ filterByCategory() 실행
   │
   └─ 정렬 변경
      └─ sortByDate() 실행
```

### 포스트 상세 페이지 (/blog/[id])

```
1. 빌드 시점
   ├─ generateStaticParams() 호출
   │  └─ getAllPostIds() 로 모든 포스트 ID 가져오기
   │     └─ 각 ID에 대해 정적 페이지 생성
   │
   └─ 각 페이지별
      └─ getPostById() 호출
         └─ 마크다운 파일 읽기 + Front Matter 파싱
            └─ processMarkdownPaths() 로 경로 변환
               └─ 정적 HTML 생성

2. 브라우저 로드
   ├─ 정적 HTML + 변환된 마크다운 전송
   │
   └─ MDXRemote 하이드레이션
      ├─ PostHeader 렌더링
      ├─ PostThumbnail 렌더링 (있는 경우)
      └─ 마크다운 → React 컴포넌트

3. 이미지/첨부파일 요청
   └─ /api/posts-media/{year-month}/{post-id}/{filename}
      └─ API Route 처리
         ├─ 파일 존재 확인
         ├─ MIME 타입 결정
         └─ 파일 전송 + 캐싱 헤더
```

---

## 🎯 디자인 패턴

### 1. Server-Side Generation (SSG)

**적용**: 홈 페이지, 블로그 목록, 포스트 상세 페이지

```tsx
// 서버 컴포넌트 (기본)
export default function HomePage() {
    const posts = getAllPostsMeta(); // 서버에서만 실행
    const projects = posts.filter(post => post.category === 'project');
    const recentPosts = posts.slice(0, 4);
    return <MainPage projects={projects} recentPosts={recentPosts} />;
}
```

**장점**:

-   SEO 최적화
-   빠른 초기 로드
-   서버 리소스 사용 가능

### 2. Client-Side Interactivity

**적용**: 검색, 필터, 정렬

```tsx
'use client'; // 클라이언트 컴포넌트

export default function PostsClient({ posts }) {
    const { filteredPosts, ... } = usePostFilter(posts);
    // 브라우저에서 실행되는 인터랙티브 로직
}

export default function MainPage({ projects, recentPosts }) {
    // 포트폴리오 메인 페이지 UI
}
```

**장점**:

-   즉각적인 반응
-   서버 요청 없이 동작
-   풍부한 UX

### 3. Custom Hooks Pattern

**적용**: 비즈니스 로직 분리

```tsx
export function usePostFilter(posts: PostMeta[]) {
    // 상태 관리
    const [search, setSearch] = useState('');

    // 메모이제이션
    const filteredPosts = useMemo(() => {
        // 필터링 로직
    }, [posts, search]);

    // 인터페이스 제공
    return { search, setSearch, filteredPosts };
}
```

**장점**:

-   로직 재사용
-   테스트 용이
-   UI와 로직 분리

### 4. Component Composition

**적용**: UI 컴포넌트 구성

```tsx
// 블로그 페이지
<PostsClient>
    <BlogHeader />
    <SearchToolbar />
    <CategoryFilter />
    <PostList>
        <PostCard />
    </PostList>
</PostsClient>

// 포트폴리오 메인
<MainPage>
    <HeroSection />
    <IntroductionSection />
    <ProfileSection />
    <ProjectCard />
    <RecentPostCard />
</MainPage>
```

**장점**:

-   단일 책임 원칙
-   재사용성
-   유지보수 용이

---

## 📦 모듈 의존성

```
app/page.tsx (서버)
  ├─ lib/posts.ts
  │  └─ types/post.ts
  └─ app/MainPage.tsx

app/MainPage.tsx (클라이언트)
  ├─ components/layout/
  │  ├─ HeroSection
  │  ├─ IntroductionSection
  │  ├─ ProfileSection
  │  ├─ SkillsSection
  │  ├─ LinksSection
  │  └─ ActivitySection
  └─ components/features/
     ├─ ProjectCard
     └─ RecentPostCard

app/blog/page.tsx (서버)
  ├─ lib/posts.ts
  └─ app/blog/PostsClient.tsx

app/blog/PostsClient.tsx (클라이언트)
  ├─ hooks/usePostFilter.ts
  ├─ components/ui/BlogHeader.tsx
  ├─ components/features/SearchToolbar.tsx
  ├─ components/features/CategoryFilter.tsx
  └─ components/features/PostList.tsx
     └─ components/features/PostCard.tsx

app/blog/[id]/page.tsx (서버)
  ├─ lib/posts.ts
  ├─ lib/pathProcessor.ts
  ├─ components/features/PostHeader.tsx
  └─ components/ui/PostThumbnail.tsx

app/api/posts-media/[...path]/route.ts (API)
  └─ Node.js fs, path
```

**원칙**:

-   서버 컴포넌트 → 파일 시스템 직접 접근
-   클라이언트 컴포넌트 → Props/Hooks/API만 사용
-   features: 기능 중심, layout: 구조 중심, ui: 재사용 UI
-   순환 의존성 없음

---

## 🚀 렌더링 전략

### Static Site Generation (SSG)

**현재 적용된 페이지**:

-   홈 페이지 (`/`)
-   블로그 목록 페이지 (`/blog`)
-   모든 포스트 상세 페이지 (`/blog/[id]`)

**빌드 프로세스**:

```
1. npm run build
   ├─ 모든 포스트 메타데이터 읽기
   ├─ generateStaticParams() 로 경로 생성
   ├─ 각 페이지별 HTML 사전 생성
   └─ .next/ 폴더에 정적 파일 저장

2. 배포 후
   └─ 사전 생성된 HTML 즉시 제공
      └─ 서버 처리 시간 = 0
```

### Dynamic API Routes

**적용 대상**: 이미지 및 첨부파일

**동작 방식**:

```
1. 브라우저가 /api/posts-media/2025-11/sample/image.png 요청
   ↓
2. Next.js API Route 실행
   ├─ 파일 경로 파싱
   ├─ 파일 시스템에서 읽기
   ├─ MIME 타입 설정
   └─ 응답 전송 (캐싱 헤더 포함)
```

---

## 🔐 보안 고려사항

### 1. 경로 탐색 방지

```tsx
// app/api/posts-media/[...path]/route.ts
const filePath = path.join(process.cwd(), 'posts', ...pathSegments);

// 자동으로 상위 디렉토리 접근 차단 (path.join)
// ../../../etc/passwd ❌ 불가능
```

### 2. MIME 타입 검증

```tsx
const contentTypes: Record<string, string> = {
    '.jpg': 'image/jpeg'
    // 허용된 타입만 명시
};

// 알 수 없는 파일 → application/octet-stream
```

### 3. 파일 존재 확인

```tsx
if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    return new NextResponse('Not Found', { status: 404 });
}
```

---

## 📊 성능 특성

### 현재 성능 프로필

| 작업             | 실행 시점 | 비용       |
| ---------------- | --------- | ---------- |
| 포스트 목록 읽기 | 빌드 시   | O(n)       |
| 포스트 상세 읽기 | 빌드 시   | O(1)       |
| 카테고리 추출    | 브라우저  | O(n)       |
| 검색/필터        | 브라우저  | O(n)       |
| 정렬             | 브라우저  | O(n log n) |
| 이미지 로드      | 요청 시   | O(1)       |

**n** = 포스트 개수

### 병목 지점 (500개 이상 시)

1. **빌드 시**: 모든 마크다운 파일 파싱
2. **브라우저**: 큰 JSON 데이터 전송
3. **필터링**: 모든 포스트 순회

### 최적화 방향

```
100개 이하: 현재 구조 유지 ✅
  └─ 성능 문제 없음

500개 이상: 페이지네이션
  ├─ 한 번에 20~50개만 렌더링
  └─ 초기 로드 데이터 크기 감소

1000개 이상: 메타데이터 캐싱
  ├─ posts/index.json 생성
  ├─ 파일 시스템 접근 최소화
  └─ 빌드 시간 단축
```

---

## 📝 포스트 작성 가이드

블로그에 새 포스트를 작성하려면 `posts/` 디렉토리 구조와 마크다운 파일 작성 양식을 따라야 합니다.

### 디렉토리 구조

```posts/
├── 2025-02/
│   ├── sample-post/
│   │   ├── index.md
│   │   └── thumbnail.jpg
│   └── another-post/
│       ├── index.md
│       └── screenshot.jpg
├── 2025-03/
│   └── new-post/
│       └── index.md
└── README.md
```
