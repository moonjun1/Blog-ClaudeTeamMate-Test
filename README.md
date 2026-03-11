# xl8.ai 개발 블로그

> Claude Code **Agent Teams**로 병렬 구축한 Next.js 개발자 블로그

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwind-css)](https://tailwindcss.com)
[![Shadcn UI](https://img.shields.io/badge/Shadcn_UI-v4-black)](https://ui.shadcn.com)

---

## 스크린샷

### 홈 페이지
![홈 페이지](./public/screenshots/home.png)

### 블로그 목록 (검색 + 태그 필터)
![블로그 목록](./public/screenshots/blog-list.png)

### 포스트 상세 (목차 사이드바)
![포스트 상세](./public/screenshots/post-detail.png)

### 시리즈 배너
![시리즈 배너](./public/screenshots/series-banner.png)

### 검색 기능
![검색](./public/screenshots/search.png)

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

## 주요 기능

- **📝 Markdown 블로그** — gray-matter 프론트매터 + unified 렌더링
- **🔍 실시간 검색** — URL 기반 검색, 제목/설명/태그 전체 검색
- **📄 페이지네이션** — 6개씩, URL 쿼리 파라미터 기반
- **📋 목차 (TOC)** — 사이드바 sticky, 스크롤 위치 하이라이트
- **📊 읽기 진행 바** — 상단 고정 진행 바
- **📋 코드 복사** — 코드 블록마다 복사 버튼 자동 추가
- **🔗 공유 버튼** — Twitter 공유 + 링크 클립보드 복사
- **💬 Giscus 댓글** — GitHub Discussions 기반, 다크모드 연동
- **📡 RSS 피드** — `/rss.xml` RSS 2.0 자동 생성
- **🏷 태그 시스템** — 태그별 포스트 필터링
- **📚 시리즈 배너** — 연속 포스트 시리즈 탐색
- **👤 작성자 소개** — 포스트 하단 작성자 카드
- **🔄 관련 포스트** — 태그 기반 관련 포스트 추천
- **🌙 다크모드** — 시스템 설정 연동, 수동 토글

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

`content/posts/` 폴더에 `.md` 파일을 추가합니다.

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
```

### 프론트매터 필드

| 필드 | 필수 | 설명 |
|------|------|------|
| `title` | ✅ | 포스트 제목 |
| `date` | ✅ | 작성일 (`YYYY-MM-DD`) |
| `tags` | ✅ | 태그 배열 (ASCII slug 권장) |
| `description` | ✅ | 요약 설명 |
| `published` | ✅ | `true`여야 목록에 표시 |
| `coverImage` | ❌ | 커버 이미지 경로 |
| `series` | ❌ | 시리즈 이름 |
| `seriesOrder` | ❌ | 시리즈 내 순서 |

> **태그 주의**: Next.js 16 Turbopack에서 한글/공백 태그는 라우팅 오류가 발생합니다. `nextjs`, `shadcn-ui` 처럼 ASCII slug를 사용하세요.

---

## Giscus 댓글 설정

1. [giscus.app](https://giscus.app) 접속 → GitHub 저장소 연결
2. `components/blog/Comments.tsx` 열기
3. 아래 값을 실제 값으로 교체:

```tsx
script.setAttribute("data-repo", "your-github-id/your-repo")
script.setAttribute("data-repo-id", "YOUR_REPO_ID")
script.setAttribute("data-category-id", "YOUR_CATEGORY_ID")
```

4. GitHub 저장소 Settings → Features → **Discussions** 활성화

---

## 프로젝트 구조

```
xl8ai-blog/
├── app/                    # Next.js App Router 페이지
│   ├── page.tsx            # 홈
│   ├── blog/
│   │   ├── page.tsx        # 블로그 목록 (검색+페이지네이션)
│   │   └── [slug]/page.tsx # 포스트 상세
│   ├── tags/[tag]/page.tsx # 태그별 포스트
│   ├── about/page.tsx      # 소개 페이지
│   └── rss.xml/route.ts    # RSS 피드
├── components/
│   ├── blog/               # 블로그 전용 컴포넌트
│   │   ├── PostCard.tsx
│   │   ├── SearchBar.tsx
│   │   ├── Pagination.tsx
│   │   ├── TableOfContents.tsx
│   │   ├── ReadingProgress.tsx
│   │   ├── CopyCodeButtons.tsx
│   │   ├── ShareButtons.tsx
│   │   ├── Comments.tsx
│   │   ├── SeriesBanner.tsx
│   │   ├── RelatedPosts.tsx
│   │   ├── AuthorBio.tsx
│   │   └── TagBadge.tsx
│   ├── layout/             # Header, Footer
│   └── theme/              # 다크모드
├── content/posts/          # Markdown 포스트
├── lib/                    # 유틸리티
│   ├── posts.ts            # 포스트 조회 함수
│   ├── mdx.ts              # Markdown → HTML
│   └── toc.ts              # 목차 추출
└── types/post.ts           # TypeScript 타입
```

---

## Claude Code Agent Teams로 구축

이 프로젝트는 [Claude Code](https://claude.ai/code)의 **Agent Teams** 기능을 활용해 병렬로 구축되었습니다.

```
팀장 (Leader)
├── ux-engineer        → TOC, 읽기 진행 바, 코드 복사 버튼
├── social-engineer    → 공유 버튼, Giscus 댓글, RSS 피드
├── discovery-engineer → 검색, 페이지네이션
└── content-engineer   → 관련 포스트, 작성자, 시리즈, 커버 이미지
```

4개 팀메이트가 동시에 각 기능을 병렬 개발 → 팀장이 통합

---

## 라이선스

MIT
