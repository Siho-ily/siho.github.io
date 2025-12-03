# Git 워크플로우 가이드

## 🌿 브랜치 전략

### 기본 브랜치

```
main
  └─ 배포용 안정 브랜치
  └─ 항상 배포 가능한 상태 유지
develop
  └─ 개발용 브랜치
  └─ 새로운 기능 및 수정 사항 통합
feature/{기능명}
  └─ 개별 기능 개발 브랜치
  └─ develop에서 분기하여 작업 후 develop에 병합
hotfix/{이슈명}
  └─ 긴급 수정 브랜치
  └─ main에서 분기하여 수정 후 main과 develop에 병합
blog/{포스트명}
  └─ 포스트 작성 전용 브랜치
  └─ main에서 분기하여 포스트 작성 후 main에 병합
```

```


---

## 📝 커밋 메시지 규칙

### 기본 형식

```

<타입>: <제목>

<본문> (선택사항)

<푸터> (선택사항)

````

### 타입 종류

| 타입       | 설명                                        | 예시                           |
| ---------- | ------------------------------------------- | ------------------------------ |
| `post`     | 새 포스트 추가                              | `post: React 성능 최적화 방법` |
| `feat`     | 새로운 기능 추가                            | `feat: 다크모드 추가`          |
| `fix`      | 버그 수정                                   | `fix: 이미지 경로 오류 수정`   |
| `style`    | 스타일 변경 (코드 포매팅, 세미콜론 누락 등) | `style: 코드 포매팅 적용`      |
| `refactor` | 코드 리팩토링                               | `refactor: 필터 로직 개선`     |
| `docs`     | 문서 수정                                   | `docs: README 업데이트`        |
| `design`   | UI/UX 디자인 변경                           | `design: 카드 레이아웃 개선`   |
| `chore`    | 기타 변경사항                               | `chore: 의존성 업데이트`       |

### 좋은 커밋 메시지 예시

```bash
# 새 포스트
post: TypeScript 제네릭 완벽 가이드

# 기능 추가
feat: 카테고리별 RSS 피드 추가

RSS 피드를 카테고리별로 구독할 수 있도록 개선
- /rss.xml - 전체 피드
- /rss/dev.xml - 개발 카테고리만
- /rss/life.xml - 일상 카테고리만

# 버그 수정
fix: 모바일에서 이미지 깨짐 현상 수정

반응형 이미지 처리를 위해 max-width 적용

# 디자인 변경
design: 포스트 카드 그림자 효과 개선

hover 시 그림자가 더 부드럽게 나타나도록 수정
````

### 나쁜 커밋 메시지 예시

```bash
❌ update
❌ fix bug
❌ 수정
❌ WIP
❌ asdfasdf
```

---

## 🔄 워크플로우

### 1. 새 포스트 작성

```bash
# 1. 최신 코드 받기
git pull origin main

# 2. 포스트 작성
# posts/2025-11/my-new-post/index.md 생성

# 3. 변경사항 확인
git status

# 4. 포스트 추가
git add posts/2025-11/my-new-post/

# 5. 커밋
git commit -m "post: 새로운 포스트 제목"

# 6. 푸시
git push origin main
```

### 2. 코드 수정 작업

```bash
# 1. 새 브랜치 생성 (선택사항)
git checkout -b feature/dark-mode

# 2. 코드 수정
# components/BlogHeader.tsx 등 수정

# 3. 테스트
npm run build
npm run dev

# 4. 변경사항 스테이징
git add components/BlogHeader.tsx
git add app/globals.css

# 5. 커밋
git commit -m "feat: 다크모드 추가

- 다크모드 토글 버튼 추가
- 색상 테마 변수 설정
- 로컬 스토리지에 설정 저장"

# 6. main 브랜치로 이동
git checkout main

# 7. 병합
git merge feature/dark-mode

# 8. 브랜치 삭제
git branch -d feature/dark-mode

# 9. 푸시
git push origin main
```

### 3. 긴급 수정

```bash
# 1. hotfix 브랜치 생성
git checkout -b hotfix/image-404

# 2. 수정
# app/api/posts-media/[...path]/route.ts 수정

# 3. 커밋
git commit -am "fix: 이미지 404 에러 수정"

# 4. main에 병합
git checkout main
git merge hotfix/image-404

# 5. 즉시 배포
git push origin main

# 6. hotfix 브랜치 삭제
git branch -d hotfix/image-404
```

---

## 🎯 자주 사용하는 명령어

### 기본 명령어

```bash
# 상태 확인
git status

# 변경사항 확인
git diff

# 로그 확인
git log --oneline --graph --all

# 특정 파일만 추가
git add <파일명>

# 모든 변경사항 추가
git add .

# 커밋
git commit -m "메시지"

# 푸시
git push origin main

# 풀
git pull origin main
```

### 브랜치 관리

```bash
# 브랜치 목록
git branch

# 새 브랜치 생성
git branch <브랜치명>

# 브랜치 전환
git checkout <브랜치명>

# 브랜치 생성 + 전환
git checkout -b <브랜치명>

# 브랜치 삭제
git branch -d <브랜치명>

# 원격 브랜치 삭제
git push origin --delete <브랜치명>
```

### 되돌리기

```bash
# 마지막 커밋 수정 (메시지 변경)
git commit --amend -m "새 메시지"

# 파일 스테이징 취소
git reset HEAD <파일명>

# 변경사항 버리기 (주의!)
git checkout -- <파일명>

# 마지막 커밋 취소 (변경사항 유지)
git reset --soft HEAD^

# 마지막 커밋 취소 (변경사항 삭제, 주의!)
git reset --hard HEAD^
```

### 원격 저장소

```bash
# 원격 저장소 확인
git remote -v

# 원격 저장소 추가
git remote add origin <URL>

# 원격 브랜치 확인
git branch -r

# 원격 브랜치 가져오기
git fetch origin

# 원격 브랜치와 병합
git pull origin main
```

---

## 🚨 실수 복구

### 1. 잘못된 파일을 커밋한 경우

```bash
# 방법 1: 마지막 커밋에서 파일 제거
git reset HEAD^ -- <파일명>
git commit --amend --no-edit

# 방법 2: 전체 커밋 취소
git reset --soft HEAD^
# 다시 올바르게 커밋
git add <올바른 파일들>
git commit -m "메시지"
```

### 2. 잘못된 브랜치에 커밋한 경우

```bash
# 1. 올바른 브랜치로 이동
git checkout correct-branch

# 2. 잘못된 브랜치의 커밋 가져오기
git cherry-pick <커밋 해시>

# 3. 잘못된 브랜치에서 커밋 제거
git checkout wrong-branch
git reset --hard HEAD^
```

### 3. 이미 푸시한 커밋을 되돌려야 하는 경우

```bash
# 방법 1: revert (추천 - 히스토리 유지)
git revert <커밋 해시>
git push origin main

# 방법 2: reset + force push (주의!)
git reset --hard <이전 커밋 해시>
git push -f origin main
```

---

## 💡 팁과 트릭

### 1. 커밋 전 체크리스트

```bash
# 1. 변경사항 확인
git status
git diff

# 2. 빌드 테스트
npm run build

# 3. 린트 확인
npm run lint

# 4. 관련 파일만 추가
git add <파일들>

# 5. 의미 있는 커밋 메시지 작성
git commit -m "타입: 명확한 설명"
```

### 2. 유용한 별칭(alias) 설정

```bash
# ~/.gitconfig 또는 git config --global로 설정

git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual 'log --oneline --graph --all'
```

사용 예:

```bash
git st          # git status
git co main     # git checkout main
git visual      # 예쁜 로그 보기
```

### 3. .gitignore 활용

```bash
# .gitignore 파일에 추가
.next/
node_modules/
.DS_Store
*.log
.env.local
.vscode/
```

### 4. 포스트 작성 시 임시 저장

```bash
# 작업 중인 내용 임시 저장
git stash

# 다른 작업 수행
git checkout main
git pull

# 임시 저장한 내용 복원
git stash pop
```

---

## 📋 포스트 작성 워크플로우 (권장)

```bash
# 1. 최신 상태 동기화
git pull origin main

# 2. 새 포스트 폴더 생성
mkdir -p posts/$(date +%Y-%m)/my-new-post
cd posts/$(date +%Y-%m)/my-new-post

# 3. index.md 생성 및 작성
# 에디터로 작성...

# 4. 로컬에서 미리보기
npm run dev
# http://localhost:3000 에서 확인

# 5. 이미지 추가 (필요시)
# 이미지 파일을 같은 폴더에 복사

# 6. 변경사항 추가
git add .

# 7. 커밋
git commit -m "post: $(cat index.md | grep 'title:' | cut -d: -f2 | xargs)"

# 8. 푸시 (자동 배포)
git push origin main
```

---

## 🔄 협업 시나리오

### 여러 명이 작업하는 경우

```bash
# A가 작업 시작
git checkout -b feature/category-filter
# 작업...
git commit -am "feat: 카테고리 필터 추가"
git push origin feature/category-filter

# B가 리뷰 후 병합
git checkout main
git pull origin main
git merge feature/category-filter
git push origin main
git branch -d feature/category-filter
git push origin --delete feature/category-filter
```

### Pull Request 사용 (GitHub)

```bash
# 1. 브랜치 생성 및 작업
git checkout -b feature/new-feature
# 작업...
git commit -am "feat: 새 기능 추가"

# 2. GitHub에 푸시
git push origin feature/new-feature

# 3. GitHub에서 Pull Request 생성

# 4. 리뷰 및 병합 후 로컬 정리
git checkout main
git pull origin main
git branch -d feature/new-feature
```
