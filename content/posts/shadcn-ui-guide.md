---
title: "Shadcn UI 실전 활용 가이드"
date: "2026-03-08"
tags: ["shadcn-ui", "frontend", "design"]
description: "Shadcn UI의 설치부터 컴포넌트 커스터마이징, 테마 시스템 활용법까지 정리합니다."
published: true
---

## Shadcn UI란?

Shadcn UI는 Radix UI 프리미티브를 기반으로 Tailwind CSS로 스타일링된 재사용 가능한 컴포넌트 모음입니다. 일반적인 컴포넌트 라이브러리와 달리 **npm 패키지로 설치하는 것이 아니라 프로젝트에 소스 코드를 직접 복사**하는 방식을 사용합니다.

### 기존 UI 라이브러리와의 차이점

| 특성 | 일반 라이브러리 | Shadcn UI |
|------|---------------|-----------|
| 설치 방식 | npm install | CLI로 소스 복사 |
| 커스터마이징 | 제한적 (props, CSS 오버라이드) | 완전한 소스 수정 가능 |
| 번들 크기 | 전체 라이브러리 포함 | 사용하는 컴포넌트만 포함 |
| 업데이트 | 패키지 버전 업데이트 | 수동 또는 선택적 업데이트 |

## 설치 및 초기 설정

### 프로젝트 초기화

Next.js 프로젝트에서 Shadcn UI를 설정하려면:

```bash
# Shadcn UI 초기화
npx shadcn@latest init

# 필요한 컴포넌트 추가
npx shadcn@latest add button card badge
```

초기화 과정에서 스타일, 색상 테마, CSS 변수 사용 여부 등을 설정할 수 있습니다.

### 프로젝트 구조

설치 후 컴포넌트는 `components/ui/` 디렉토리에 위치합니다:

```
components/
├── ui/
│   ├── button.tsx
│   ├── card.tsx
│   ├── badge.tsx
│   └── ...
└── ...
```

## 컴포넌트 커스터마이징

Shadcn UI의 가장 큰 장점은 소스 코드를 직접 수정할 수 있다는 점입니다.

### Button 컴포넌트 예시

기본 Button 컴포넌트에 커스텀 variant를 추가하는 방법:

```tsx
// components/ui/button.tsx
const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent",
        // 커스텀 variant 추가
        gradient:
          "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:opacity-90",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);
```

### Card 컴포넌트 활용

Card 컴포넌트는 블로그 포스트 카드, 프로필 카드 등 다양하게 활용할 수 있습니다:

```tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

function PostCard({ title, description, date }: PostCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{date}</CardDescription>
      </CardHeader>
      <CardContent>
        <p>{description}</p>
      </CardContent>
    </Card>
  );
}
```

## 테마 시스템

Shadcn UI는 CSS 변수를 활용한 강력한 테마 시스템을 제공합니다.

### CSS 변수 구조

`globals.css`에서 라이트/다크 테마의 색상을 정의합니다:

```css
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222 84% 5%;
    --primary: 222 47% 11%;
    --primary-foreground: 210 40% 98%;
  }

  .dark {
    --background: 222 84% 5%;
    --foreground: 210 40% 98%;
    --primary: 210 40% 98%;
    --primary-foreground: 222 47% 11%;
  }
}
```

### 다크 모드 전환

`next-themes`를 사용하면 간편하게 다크 모드를 구현할 수 있습니다:

```tsx
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";

function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "dark" ? <Sun /> : <Moon />}
    </Button>
  );
}
```

## 실전 팁

1. **필요한 컴포넌트만 추가**: 전체를 설치하지 말고 실제 사용할 컴포넌트만 추가하세요
2. **디자인 토큰 활용**: CSS 변수를 적극 활용하여 일관된 디자인을 유지하세요
3. **접근성 유지**: Radix UI 기반이므로 기본 접근성이 잘 갖춰져 있지만, 커스터마이징 시 ARIA 속성을 유지하세요
4. **타입 안전성**: TypeScript와 함께 사용하면 variant, size 등의 props에 대한 자동 완성과 타입 체크를 받을 수 있습니다
