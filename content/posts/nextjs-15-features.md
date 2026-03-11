---
title: "Next.js 15의 주요 변경점 총정리"
date: "2026-03-05"
tags: ["nextjs", "react", "frontend"]
description: "Next.js 15에서 달라진 핵심 기능들을 살펴봅니다. React 19 지원, Turbopack 안정화, 캐싱 전략 변경 등을 다룹니다."
published: true
series: "블로그 개발기"
seriesOrder: 2
---

## Next.js 15 주요 변경점

Next.js 15는 React 19를 기반으로 여러 중요한 변경점을 포함하고 있습니다. 이 글에서는 실제 프로젝트에 영향을 미치는 핵심 변경 사항들을 정리합니다.

## React 19 지원

Next.js 15는 React 19를 공식 지원하며, 새로운 기능들을 활용할 수 있습니다.

### 서버 컴포넌트의 진화

React 19에서는 서버 컴포넌트가 더욱 안정화되었습니다. `async/await`을 컴포넌트에서 직접 사용할 수 있어 데이터 페칭이 자연스러워졌습니다:

```tsx
// app/posts/[slug]/page.tsx
export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  return <article>{post?.title}</article>;
}
```

### 새로운 훅: `use`

`use` 훅은 Promise와 Context를 컴포넌트 내에서 직접 소비할 수 있게 해줍니다. 기존의 `useEffect` + `useState` 패턴을 대체할 수 있습니다.

```tsx
import { use } from "react";

function UserProfile({ userPromise }: { userPromise: Promise<User> }) {
  const user = use(userPromise);
  return <div>{user.name}</div>;
}
```

## Turbopack 안정화

Next.js 15에서 Turbopack이 개발 서버용으로 안정화되었습니다. Webpack 대비 **최대 76% 빠른** 로컬 서버 시작 속도를 보여줍니다.

```bash
# Turbopack으로 개발 서버 실행
next dev --turbopack
```

### 주요 성능 개선

| 항목 | Webpack | Turbopack | 개선율 |
|------|---------|-----------|--------|
| 콜드 스타트 | 3.2초 | 0.8초 | 75% |
| HMR | 450ms | 120ms | 73% |
| 라우트 컴파일 | 800ms | 200ms | 75% |

## 캐싱 전략 변경

Next.js 15에서 가장 큰 **Breaking Change**는 캐싱 기본값의 변경입니다.

### fetch 요청의 기본 동작 변경

이전에는 `fetch`가 기본적으로 캐시되었지만, 이제는 **캐시하지 않는 것이 기본**입니다:

```typescript
// Next.js 14: 기본적으로 캐시됨
// Next.js 15: 기본적으로 캐시되지 않음
const data = await fetch("https://api.example.com/data");

// 명시적으로 캐시하려면:
const cachedData = await fetch("https://api.example.com/data", {
  cache: "force-cache",
});
```

### Route Handler 캐싱

GET Route Handler도 더 이상 기본적으로 캐시되지 않습니다. 정적 응답이 필요하면 명시적으로 설정해야 합니다:

```typescript
// app/api/data/route.ts
export const dynamic = "force-static";

export async function GET() {
  return Response.json({ data: "cached response" });
}
```

## 비동기 params와 searchParams

`params`와 `searchParams`가 Promise로 변경되었습니다. 기존 코드에서 마이그레이션이 필요합니다:

```tsx
// Before (Next.js 14)
function Page({ params }: { params: { id: string } }) {
  return <div>{params.id}</div>;
}

// After (Next.js 15)
async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <div>{id}</div>;
}
```

## 마이그레이션 팁

Next.js 15로 업그레이드할 때 주의할 점을 정리하면:

1. **캐싱 전략 점검**: 기존에 암묵적으로 캐시되던 API 호출을 확인하세요
2. **params/searchParams 비동기화**: 모든 페이지와 레이아웃의 props 타입을 업데이트하세요
3. **React 19 호환성**: 사용 중인 서드파티 라이브러리의 React 19 지원 여부를 확인하세요
4. **Turbopack 전환**: 개발 환경에서 Turbopack을 사용해 빌드 속도를 개선하세요

새 프로젝트를 시작한다면 Next.js 15를 적극 권장합니다. 기존 프로젝트라면 공식 마이그레이션 가이드를 참고하여 단계적으로 업그레이드하는 것을 추천합니다.
