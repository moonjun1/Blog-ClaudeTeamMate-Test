import Image from "next/image"
import Link from "next/link"

export function AuthorBio() {
  return (
    <div className="rounded-lg border bg-card p-6 flex items-start gap-4">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-2xl flex-shrink-0 overflow-hidden">
        <span>👨‍💻</span>
      </div>
      <div className="space-y-2">
        <div>
          <h3 className="font-semibold text-lg">xl8ai</h3>
          <p className="text-sm text-muted-foreground">개발자 · 기술 블로거</p>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Next.js, React, TypeScript를 주로 다루는 프론트엔드 개발자입니다.
          경험과 인사이트를 공유하며 함께 성장하는 커뮤니티를 지향합니다.
        </p>
        <div className="flex gap-3 text-sm">
          <Link
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            GitHub
          </Link>
          <Link
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Twitter
          </Link>
        </div>
      </div>
    </div>
  )
}
