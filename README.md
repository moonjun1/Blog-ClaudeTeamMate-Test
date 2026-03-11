# xl8.ai 개발 블로그

> Claude Code **Agent Teams**로 병렬 구축한 Next.js 개발자 블로그

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwind-css)](https://tailwindcss.com)
[![Shadcn UI](https://img.shields.io/badge/Shadcn_UI-v4-black)](https://ui.shadcn.com)

---

## 📸 스크린샷

### 홈 페이지 (라이트 모드)
최신 포스트 3개와 태그 목록을 한눈에 볼 수 있는 메인 페이지입니다.

![홈 페이지](./public/screenshots/home.png)

---

### 홈 페이지 (다크 모드)
우측 상단 토글 버튼 하나로 다크/라이트 모드를 전환할 수 있습니다. 시스템 설정을 자동으로 따라가며, 수동 토글도 가능합니다.

![홈 다크 모드](./public/screenshots/home-dark.png)

---

### 블로그 목록
전체 포스트 목록입니다. 상단 검색창과 태그 필터를 통해 원하는 포스트를 빠르게 찾을 수 있습니다.

![블로그 목록](./public/screenshots/blog-list.png)

---

### 실시간 검색
검색어를 입력하면 제목, 설명, 태그를 동시에 검색합니다. URL에 검색어가 반영되어 공유와 북마크가 가능합니다.

![검색](./public/screenshots/search.png)

---

### 태그 목록 페이지
전체 태그와 각 태그의 포스트 수를 한눈에 볼 수 있습니다.

![태그 목록](./public/screenshots/tags-page.png)

---

### 태그별 포스트 필터링
태그를 클릭하면 해당 태그의 포스트만 모아서 볼 수 있습니다.

![태그 필터링](./public/screenshots/tag-filtered.png)

---

### 포스트 상세 — 상단 (시리즈 배너 + TOC)
포스트 제목, 작성일, 읽기 시간, 태그가 표시됩니다. 시리즈 포스트의 경우 시리즈 내 전체 목록이 배너로 표시되어 순서대로 읽을 수 있습니다. 우측 사이드바에는 목차(TOC)가 sticky로 고정됩니다.

![포스트 상단](./public/screenshots/post-detail-top.png)

---

### 목차 (TOC) 사이드바
H2, H3 헤딩을 자동으로 추출하여 우측에 목차를 생성합니다. 스크롤 위치에 따라 현재 읽고 있는 섹션이 하이라이트됩니다.

![목차 사이드바](./public/screenshots/post-detail-toc.png)

---

### 코드 블록 — 복사 버튼
모든 코드 블록 우측 상단에 **복사** 버튼이 자동으로 추가됩니다. 클릭하면 클립보드에 복사되고 "✓ 복사됨"으로 바뀝니다.

![코드 복사](./public/screenshots/post-detail-code.png)

---

### 포스트 하단 — 공유 / 작성자 / 관련 포스트
- **공유 버튼**: Twitter 공유 + 링크 복사
- **작성자 소개**: 글쓴이 프로필과 SNS 링크
- **관련 포스트**: 같은 태그를 가진 포스트를 자동으로 추천
- **댓글**: Giscus (GitHub Discussions 기반) 댓글 위젯

![포스트 하단](./public/screenshots/post-detail-bottom.png)

---

### About 페이지
블로그 운영자 소개 페이지입니다.

![About](./public/screenshots/about.png)

---

### 모바일 — 홈
390px 모바일 화면에서도 완전히 반응형으로 동작합니다. 헤더 메뉴는 햄버거 메뉴로 축소됩니다.

![모바일 홈](./public/screenshots/mobile-home.png)

---

### 모바일 — 포스트 상세
모바일에서는 TOC 사이드바가 숨겨지고 콘텐츠가 전체 너비로 표시됩니다.

![모바일 포스트](./public/screenshots/mobile-post.png)

---

## 기술 스택

| 분류 | 기술 |
|------|------|
| 프레임워크 | Next.js 16 (App Router, Turbopack) |
| 언어 | TypeScript 5 |
| 스타일링 | Tailwind CSS v4 |
| UI 컴포넌트 | Shadcn UI v4 |
| 콘텐츠 | Markdown (gray-matter, unified, rehype) |
| 다크모드 | next-themes |
| 댓글 | Giscus (GitHub Discussions) |

---

## 전체 기능 목록

| 기능 | 설명 |
|------|------|
| 📝 Markdown 블로그 | gray-matter 프론트매터 파싱, unified + rehype 렌더링, 문법 하이라이팅 |
| 🌙 다크모드 | 시스템 설정 자동 연동, 수동 토글, 새로고침 후에도 유지 |
| 🔍 실시간 검색 | 제목·설명·태그 동시 검색, URL 반영으로 공유 가능 |
| 📄 페이지네이션 | 6개씩 페이지 분할, URL 쿼리 파라미터 기반 |
| 🏷 태그 시스템 | 태그별 포스트 필터링, 태그 목록 + 포스트 수 표시 |
| 📊 읽기 진행 바 | 페이지 상단 고정, 스크롤 위치에 따라 실시간 업데이트 |
| 📋 목차 (TOC) | H2/H3 자동 추출, 사이드바 sticky 고정, 현재 위치 하이라이트 |
| 📋 코드 복사 | 모든 코드 블록에 복사 버튼 자동 추가 |
| 📚 시리즈 배너 | 연속 포스트의 시리즈 목록 표시, 현재 포스트 하이라이트 |
| 🔗 공유 버튼 | Twitter 공유 + URL 클립보드 복사 |
| 👤 작성자 소개 | 포스트 하단 작성자 프로필 카드 |
| 🔄 관련 포스트 | 태그 기반 유사 포스트 자동 추천 (최대 3개) |
| 💬 Giscus 댓글 | GitHub Discussions 기반, 다크모드 자동 연동 |
| 📡 RSS 피드 | `/rss.xml` RSS 2.0 자동 생성 |
| 🗺 Sitemap | `/sitemap.xml` 자동 생성 |
| 🤖 robots.txt | `/robots.txt` 자동 생성 |
| 📱 반응형 디자인 | 모바일/태블릿/데스크탑 완전 지원 |
| 🖼 커버 이미지 | 포스트별 커버 이미지 지원 |
| ⚡ SEO | OG 태그, Twitter Card, 메타데이터 자동 생성 |

---

## 시작하기

### 설치

```bash
git clone https://github.com/moonjun1/Blog-ClaudeTeamMate-Test.git
cd Blog-ClaudeTeamMate-Test
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

### 프로덕션 빌드

```bash
npm run build
npm run start
```

---

## 포스트 작성법

`content/posts/` 폴더에 `.md` 파일을 추가합니다. 파일명이 URL slug가 됩니다.

```markdown
---
title: "포스트 제목"
date: "2026-03-11"
tags: ["nextjs", "react"]
description: "포스트 요약 설명"
published: true
coverImage: "/images/cover.png"   # 선택사항
series: "시리즈 이름"              # 선택사항
seriesOrder: 1                    # 선택사항
---

## 본문 내용

Markdown으로 자유롭게 작성하세요.

```ts
// 코드 블록도 지원합니다
const hello = "world"
```
```

### 프론트매터 필드

| 필드 | 필수 | 설명 |
|------|------|------|
| `title` | ✅ | 포스트 제목 |
| `date` | ✅ | 작성일 (`YYYY-MM-DD`) |
| `tags` | ✅ | 태그 배열 (ASCII slug 권장) |
| `description` | ✅ | 요약 설명 (목록 카드, SEO에 사용) |
| `published` | ✅ | `true`여야 목록에 표시됨 |
| `coverImage` | ❌ | 커버 이미지 경로 (`/images/...`) |
| `series` | ❌ | 시리즈 이름 (같은 값끼리 묶임) |
| `seriesOrder` | ❌ | 시리즈 내 순서 (숫자) |

> **태그 주의**: Next.js 16 Turbopack에서 한글/공백 태그는 라우팅 오류가 발생합니다.
> `nextjs`, `shadcn-ui` 처럼 영문 소문자 + 하이픈을 사용하세요.

---

## Giscus 댓글 설정

1. GitHub 저장소 Settings → Features → **Discussions** 활성화
2. [giscus.app](https://giscus.app) 접속 → 저장소 연결 → 설정값 복사
3. `components/blog/Comments.tsx` 열기
4. 아래 값을 실제 값으로 교체:

```tsx
script.setAttribute("data-repo", "your-id/your-repo")
script.setAttribute("data-repo-id", "YOUR_REPO_ID")
script.setAttribute("data-category-id", "YOUR_CATEGORY_ID")
```

---

## 프로젝트 구조

```
xl8ai-blog/
├── app/
│   ├── page.tsx                # 홈 (최신 포스트 + 태그)
│   ├── about/page.tsx          # 소개 페이지
│   ├── blog/
│   │   ├── page.tsx            # 블로그 목록 (검색 + 페이지네이션)
│   │   └── [slug]/page.tsx     # 포스트 상세 (모든 기능 통합)
│   ├── tags/
│   │   ├── page.tsx            # 전체 태그 목록
│   │   └── [tag]/page.tsx      # 태그별 포스트
│   └── rss.xml/route.ts        # RSS 피드
├── components/
│   ├── blog/
│   │   ├── PostCard.tsx        # 포스트 카드
│   │   ├── TagBadge.tsx        # 태그 배지
│   │   ├── SearchBar.tsx       # 검색 바
│   │   ├── Pagination.tsx      # 페이지네이션
│   │   ├── ReadingProgress.tsx # 읽기 진행 바
│   │   ├── TableOfContents.tsx # 목차 사이드바
│   │   ├── CopyCodeButtons.tsx # 코드 복사 버튼
│   │   ├── ShareButtons.tsx    # 공유 버튼
│   │   ├── Comments.tsx        # Giscus 댓글
│   │   ├── SeriesBanner.tsx    # 시리즈 배너
│   │   ├── RelatedPosts.tsx    # 관련 포스트
│   │   └── AuthorBio.tsx       # 작성자 소개
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── theme/
│       ├── ThemeProvider.tsx
│       └── ThemeToggle.tsx
├── content/posts/              # Markdown 포스트 파일
├── lib/
│   ├── posts.ts                # 포스트 조회/필터/정렬 함수
│   ├── mdx.ts                  # Markdown → HTML 변환
│   └── toc.ts                  # 목차 추출
└── types/post.ts               # TypeScript 타입 정의
```

---

## Claude Code Agent Teams로 구축

이 프로젝트는 [Claude Code](https://claude.ai/code)의 **Agent Teams** 기능을 활용해 4개 팀메이트가 병렬로 개발했습니다.

```
팀장 (Leader)
├── ux-engineer        → 읽기 진행 바, 목차(TOC), 코드 복사 버튼
├── social-engineer    → 공유 버튼, Giscus 댓글, RSS 피드
├── discovery-engineer → 실시간 검색, 페이지네이션
└── content-engineer   → 시리즈 배너, 관련 포스트, 작성자 소개, 커버 이미지
```

팀메이트들이 동시에 각자의 기능을 구현하고, 팀장이 최종 통합 및 빌드 검증을 수행했습니다.

---

## 라이선스

MIT
