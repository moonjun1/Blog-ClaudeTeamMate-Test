import { PageHeader } from "@/components/ui/PageHeader"
import { Separator } from "@/components/ui/separator"

export const metadata = {
  title: "About",
  description: "xl8.ai 블로그 소개",
}

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="About" description="xl8.ai 개발 블로그 소개" />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h2>안녕하세요 👋</h2>
        <p>
          xl8.ai는 개발 경험과 기술적 인사이트를 기록하고 공유하는 개발자 블로그입니다.
          학습하면서 얻은 지식을 정리하고, 문제를 해결하는 과정을 공유합니다.
        </p>

        <Separator className="my-6" />

        <h2>기술 스택</h2>
        <ul>
          <li><strong>프레임워크</strong>: Next.js 15 (App Router)</li>
          <li><strong>언어</strong>: TypeScript</li>
          <li><strong>스타일링</strong>: Tailwind CSS v4</li>
          <li><strong>UI 컴포넌트</strong>: Shadcn UI</li>
          <li><strong>콘텐츠</strong>: Markdown / MDX</li>
          <li><strong>테마</strong>: next-themes (다크모드 지원)</li>
        </ul>

        <Separator className="my-6" />

        <h2>주요 관심사</h2>
        <ul>
          <li>현대적인 웹 프론트엔드 개발</li>
          <li>TypeScript와 타입 안전성</li>
          <li>React 서버 컴포넌트와 성능 최적화</li>
          <li>개발자 경험(DX) 개선</li>
        </ul>
      </div>
    </div>
  )
}
